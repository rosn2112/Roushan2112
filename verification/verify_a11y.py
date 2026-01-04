from playwright.sync_api import sync_playwright

def verify_accessibility_attributes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:8080/index.html")

        # Verify Header CTA
        cta = page.locator(".header--cta")
        print(f"CTA aria-label: {cta.get_attribute('aria-label')}")
        assert cta.get_attribute("aria-label") == "Hire Me"

        # Verify Nav Toggle
        nav_toggle = page.locator(".header--nav-toggle")
        print(f"Nav Toggle role: {nav_toggle.get_attribute('role')}")
        print(f"Nav Toggle tabindex: {nav_toggle.get_attribute('tabindex')}")
        print(f"Nav Toggle aria-label: {nav_toggle.get_attribute('aria-label')}")
        assert nav_toggle.get_attribute("role") == "button"
        assert nav_toggle.get_attribute("tabindex") == "0"
        assert nav_toggle.get_attribute("aria-label") == "Toggle Navigation"

        # Verify News Feed Items
        news_items = page.locator(".news-feed li")
        count = news_items.count()
        print(f"Found {count} news items")
        for i in range(count):
            item = news_items.nth(i)
            assert item.get_attribute("role") == "button"
            assert item.get_attribute("tabindex") == "0"

        # Verify Keydown (Enter) on News Item
        # We need to scroll to it first because the layout is 3D and tricky.
        # But let's try to focus and press Enter.

        # Click "Contact" in nav to go to that section first?
        # The site is a single page with 3D transitions.
        # Navigation is complex.

        # Let's just screenshot the DOM attributes or something visible?
        # The visual change is minimal (focus styles usually), but attributes are invisible.
        # We can try to take a screenshot of the focus state.

        # Navigate to Contact section
        # We need to click "Contact" in the side nav.
        page.locator(".side-nav li").last.click()
        page.wait_for_timeout(1000) # Wait for transition

        # Focus on the first news item
        page.keyboard.press("Tab") # Focus might be somewhere else
        # Force focus for screenshot
        news_items.first.focus()
        page.screenshot(path="verification/focus_state.png")
        print("Screenshot taken at verification/focus_state.png")

        browser.close()

if __name__ == "__main__":
    verify_accessibility_attributes()
