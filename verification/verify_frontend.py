from playwright.sync_api import sync_playwright, expect

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to local server
        page.goto("http://localhost:8000")

        # Check title
        expect(page).to_have_title("Roushan!")

        # Navigate to Contact section
        # The site uses a 3D perspective navigation.
        # We need to click the "Contact" link in the nav.

        # Wait for nav to be visible (it might be hidden initially or animating)
        # The side nav is .side-nav

        contact_nav_item = page.locator(".side-nav li").filter(has_text="Contact")
        contact_nav_item.click()

        # Wait for transition (800ms as per memory/code)
        page.wait_for_timeout(1000)

        # Verify Contact Links have aria-labels
        email_link = page.locator('a[href^="mailto:roshannigams6@gmail.com"]')
        linkedin_link = page.locator('a[href*="linkedin.com"]')
        instagram_link = page.locator('a[href*="instagram.com"]')

        expect(email_link).to_have_attribute("aria-label", "Send email to roshannigams6@gmail.com")
        expect(linkedin_link).to_have_attribute("aria-label", "Visit LinkedIn profile")
        expect(instagram_link).to_have_attribute("aria-label", "Visit Instagram profile")

        print("✅ Aria labels verified via Playwright")

        # Take a screenshot of the contact card
        contact_card = page.locator(".contact-card")
        contact_card.scroll_into_view_if_needed()
        page.screenshot(path="verification/contact_card.png")
        print("📸 Screenshot taken at verification/contact_card.png")

        browser.close()

if __name__ == "__main__":
    verify_frontend()
