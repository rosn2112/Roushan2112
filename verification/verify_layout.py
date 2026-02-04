from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")

        # The site structure is a bit complex. The "Contact" link in the side nav.
        # Let's try to click it.
        # There are multiple navs. .side-nav is one.

        print("Clicking Contact nav item...")
        page.click(".side-nav li:nth-child(5)")

        # Wait for transition (800ms + buffer)
        page.wait_for_timeout(1500)

        # Check if contact card is visible
        contact_card = page.locator(".contact-card")
        if contact_card.is_visible():
            print("Contact card is visible. Taking screenshot.")
            contact_card.screenshot(path="verification/contact_card.png")
        else:
            print("Contact card not visible? Taking full page screenshot.")
            page.screenshot(path="verification/full_page.png")

        browser.close()

if __name__ == "__main__":
    run()
