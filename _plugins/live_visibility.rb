module Jekyll
  class LiveVisibilityGenerator < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      return unless ENV["JEKYLL_ENV"] == "production"

      site.posts.docs.delete_if { |post| post.data["show_in_live"] == false }
      site.pages.delete_if { |page| page.data["show_in_live"] == false }
    end
  end
end
