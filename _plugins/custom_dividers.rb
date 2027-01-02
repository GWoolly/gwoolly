require "cgi"

module Jekyll
  class CustomDividersGenerator < Jekyll::Generator
    safe true

    def generate(site)
      icons = site.data["icons"] || {}
      dividers = site.data["dividers"] || {}
      documents = site.pages + site.posts.docs

      documents.each do |doc|
        next unless doc.output_ext == ".html"
        next unless doc.data["layout"]

        content = doc.content.dup
        content.gsub!(/^---"([^"]+)"---[ \t]*\r?$/) do
          text = CGI.escapeHTML(Regexp.last_match(1))
          text_divider = dividers["text"] || {}
          box = text_divider["box"]
          next Regexp.last_match(0) unless box

          "<div class=\"text-divider\" style=\"--divider-box:url('img/dividers/#{box}')\"><span class=\"text-divider-box\">#{text}</span></div>"
        end

        content.gsub!(/^---div([A-Za-z0-9_-]+)---[ \t]*\r?$/) do
          name = Regexp.last_match(1).downcase
          graphic = dividers[name]
          next Regexp.last_match(0) unless graphic

          "<hr class=\"graphic-divider\" style=\"--divider-graphic:url('img/dividers/#{graphic}')\">"
        end

        content.gsub!(/^---([A-Za-z0-9_-]+)---[ \t]*\r?$/) do
          match = Regexp.last_match(0)
          name = Regexp.last_match(1).downcase
          icon = icons[name]
          next match unless icon

          icon = icon.to_s
          if icon.start_with?("\\")
            divider_class = "star-div custom-divider"
            style = "--hr-icon:'#{icon}'"
          else
            divider_class = "star-div custom-divider image"
            style = "--hr-image:url('img/icons/#{icon}')"
          end

          "<hr class=\"#{divider_class}\" style=\"#{style}\">"
        end

        content.gsub!(/^-{3,}[ \t]*\r?$/) { '<hr class="row-divider">' }
        content.gsub!(/^(\*{3,}|_{3,})[ \t]*\r?$/) { '<hr class="regular-divider">' }

        doc.content = content
      end
    end
  end
end
