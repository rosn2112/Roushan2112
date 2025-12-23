from playwright.sync_api import sync_playwright

def verify_accessibility():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:8000")

        # Wait for page to load
        page.wait_for_load_state("networkidle")

        print("Navigating to Contact section...")
        # The side nav items are <li><span>Text</span></li>
        # We need to click the one with text "Contact"
        contact_nav = page.locator(".side-nav li").filter(has_text="Contact")
        contact_nav.click()

        # Wait for transition (the JS has timeouts of 800ms or 400ms usually, let's wait 2s)
        page.wait_for_timeout(2000)

        print("Checking News Feed Items...")
        news_items = page.locator(".news-feed ul li")
        first_item = news_items.first

        # Focus on first item
        print("Focusing on first news item...")
        first_item.focus()
        page.screenshot(path="verification/accessibility_focused.png")

        # Press Enter
        print("Pressing Enter...")
        page.keyboard.press("Enter")

        # Wait for modal
        page.wait_for_timeout(1000)

        modal = page.locator("#news-modal")
        # Check display style because it might use display: flex/none
        display = modal.evaluate("element => getComputedStyle(element).display")
        print(f"Modal display style: {display}")

        if display != "none":
            print("PASS: Modal opened via Enter key")
            page.screenshot(path="verification/accessibility_modal_open.png")

            # Now close with Escape
            print("Pressing Escape...")
            page.keyboard.press("Escape")
            page.wait_for_timeout(1000)

            display_after = modal.evaluate("element => getComputedStyle(element).display")
            if display_after == "none":
                print("PASS: Modal closed via Escape key")
            else:
                print(f"FAIL: Modal display is {display_after}, expected none")
        else:
            print("FAIL: Modal did not open via Enter key")
            page.screenshot(path="verification/accessibility_fail.png")

        browser.close()

if __name__ == "__main__":
    verify_accessibility()
