from playwright.sync_api import sync_playwright, expect

def verify_accessibility_attributes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:8080/index.html")

        # Verify that the role="button" is added to the close button
        close_button = page.locator(".close-button")
        expect(close_button).to_have_attribute("role", "button")
        expect(close_button).to_have_attribute("tabindex", "0")
        expect(close_button).to_have_attribute("aria-label", "Close modal")

        # Verify that role="button" is added to news items
        news_item = page.locator(".news-feed li").first
        expect(news_item).to_have_attribute("role", "button")
        expect(news_item).to_have_attribute("tabindex", "0")

        # Verify that role="button" is added to slider navigation
        prev_slider = page.locator(".slider--prev")
        expect(prev_slider).to_have_attribute("role", "button")
        expect(prev_slider).to_have_attribute("tabindex", "0")
        expect(prev_slider).to_have_attribute("aria-label", "Previous slide")

        # Verify header toggle
        nav_toggle = page.locator(".header--nav-toggle")
        expect(nav_toggle).to_have_attribute("role", "button")
        expect(nav_toggle).to_have_attribute("tabindex", "0")
        expect(nav_toggle).to_have_attribute("aria-label", "Toggle navigation")

        # Verify script loading
        # We can check if the script tag exists
        script = page.locator("script[src='assets/js/accessibility.js']")
        expect(script).to_have_count(1)

        # Take a screenshot
        page.screenshot(path="verification/accessibility_check.png")
        print("Verification passed!")
        browser.close()

if __name__ == "__main__":
    verify_accessibility_attributes()
