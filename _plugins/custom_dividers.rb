module Jekyll
  class CustomDividersGenerator < Jekyll::Generator
    safe true

    def generate(site)
      icons = site.data["icons"] || {}
      documents = site.pages + site.posts.docs

      documents.each do |doc|
        next unless doc.output_ext == ".html"
        next unless doc.data["layout"]

        content = doc.content.dup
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
