from playwright.sync_api import sync_playwright

def verify_ux_changes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:8080")

        # 1. Verify Social Links ARIA labels
        social_links = page.locator(".contact-card a")
        count = social_links.count()
        print(f"Found {count} social links")

        for i in range(count):
            link = social_links.nth(i)
            aria_label = link.get_attribute("aria-label")
            href = link.get_attribute("href")
            print(f"Link {i}: href={href}, aria-label={aria_label}")
            if not aria_label:
                print(f"ERROR: Link {href} missing aria-label")

        # 2. Verify News Feed Accessibility
        # Go to Contact section to see news feed (it's the last one)
        # The site uses a complex 3D transition, so we might just need to wait or click the nav.
        # Clicking 'Contact' in side nav
        page.locator(".side-nav li").last.click()

        # Wait for transition (approx 800ms per JS)
        page.wait_for_timeout(1000)

        # Check if news feed items have tabindex and role
        news_items = page.locator(".news-feed li")
        item_count = news_items.count()
        print(f"Found {item_count} news items")

        first_item = news_items.first
        tabindex = first_item.get_attribute("tabindex")
        role = first_item.get_attribute("role")
        print(f"First news item: tabindex={tabindex}, role={role}")

        if tabindex != "0":
            print("ERROR: News item missing tabindex=0")
        if role != "button":
            print("ERROR: News item missing role=button")

        # 3. Test Keyboard Interaction
        # Focus the first item
        first_item.focus()
        # Press Enter
        page.keyboard.press("Enter")

        # Check if modal opened
        modal = page.locator("#news-modal")
        expect_modal = modal.is_visible()
        print(f"Modal visible after Enter: {expect_modal}")

        if expect_modal:
            page.screenshot(path="verification/modal_open.png")
            print("Screenshot saved to verification/modal_open.png")

            # Test Escape to close
            page.keyboard.press("Escape")
            page.wait_for_timeout(500)
            modal_closed = not modal.is_visible()
            print(f"Modal closed after Escape: {modal_closed}")
        else:
            print("ERROR: Modal did not open on Enter key")

        browser.close()

if __name__ == "__main__":
    verify_ux_changes()
