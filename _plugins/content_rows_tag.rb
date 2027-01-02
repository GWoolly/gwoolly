require "nokogiri"

module Jekyll
  class ContentRowsTag < Liquid::Tag
    def initialize(tag_name, markup, tokens)
      super
      @expressions = markup.strip.split(/\s+/).map do |expression|
        Liquid::Expression.parse(expression)
      end
    end

    def render(context)
      content = context.evaluate(@expressions[0]).to_s
      stagger = @expressions[1] && context.evaluate(@expressions[1]) == true
      fragment = Nokogiri::HTML.fragment(content)
      groups = []
      current_nodes = []
      row_index = 0

      fragment.children.each do |node|
        if node.element? && node.name == "hr" &&
           node["class"].to_s.split.include?("row-divider")
          groups << [nil, current_nodes] unless current_nodes.empty?
          current_nodes = []
        elsif node.element? && node.name == "h1"
          groups << [nil, current_nodes] unless current_nodes.empty?
          groups << [node.unlink, []]
          current_nodes = []
        else
          current_nodes << node
        end
      end
      groups << [nil, current_nodes] unless current_nodes.empty?

      groups.filter_map do |heading, nodes|
        if heading
          "<div class=\"content-row-heading\">#{heading.to_html}</div>"
        elsif nodes.all? { |node| node.text? && node.text.strip.empty? }
          nil
        else
          group = Nokogiri::HTML.fragment("")
          nodes.each { |node| group.add_child(node.unlink) }

          text_nodes = []
          media_nodes = []

          group.children.each do |node|
            if media_node?(node)
              media_nodes << node
            else
              text_nodes << node
            end
          end

          text_html = text_nodes.map(&:to_html).join
          media_html = media_nodes.map(&:to_html).join
          text_wrapper = text_html.empty? ? "" : "<div class=\"content-row-text\">#{text_html}</div>"
          media_wrapper = media_html.empty? ? "" : "<div class=\"content-row-media\">#{media_html}</div>"
          stagger_class = stagger && row_index.odd? ? " content-row-staggered" : ""
          row_index += 1

          "<div class=\"content-row#{stagger_class}\">#{text_wrapper}#{media_wrapper}</div>"
        end
      end.join
    end

    private

    def media_node?(node)
      return true if node.element? && %w[img figure iframe video audio picture].include?(node.name)
      return true if node.element? && node["class"].to_s.split.include?("single-image-gallery")
      return true if node.element? && node["class"].to_s.split.include?("photo-inner")
      return true if node.element? && node["class"].to_s.split.any? { |name| %w[video-container media-container square-container portrait-container].include?(name) }

      node.element? && node.name == "p" &&
        node.css("img").any? &&
        node.text.strip.empty?
    end
  end
end

Liquid::Template.register_tag("content_rows", Jekyll::ContentRowsTag)
