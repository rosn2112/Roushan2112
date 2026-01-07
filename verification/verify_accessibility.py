from playwright.sync_api import sync_playwright, expect

def verify_accessibility(page):
    page.goto("http://localhost:8080/index.html")

    # 1. Verify Social Links have ARIA labels
    email_link = page.locator('a[href^="mailto:roshannigams6@gmail.com"]')
    expect(email_link).to_have_attribute("aria-label", "Email me at roshannigams6@gmail.com")

    linkedin_link = page.locator('a[href^="https://www.linkedin.com"]')
    expect(linkedin_link).to_have_attribute("aria-label", "Visit my LinkedIn profile")

    instagram_link = page.locator('a[href^="https://www.instagram.com"]')
    expect(instagram_link).to_have_attribute("aria-label", "Visit my Instagram profile")

    # 2. Verify Keyboard Accessibility for custom elements
    # Nav Toggle
    nav_toggle = page.locator('.header--nav-toggle')
    expect(nav_toggle).to_have_attribute("role", "button")
    expect(nav_toggle).to_have_attribute("tabindex", "0")
    expect(nav_toggle).to_have_attribute("aria-label", "Toggle navigation")

    # Slider Prev
    slider_prev = page.locator('.slider--prev')
    expect(slider_prev).to_have_attribute("role", "button")
    expect(slider_prev).to_have_attribute("tabindex", "0")
    expect(slider_prev).to_have_attribute("aria-label", "Previous slide")

    # Slider Next
    slider_next = page.locator('.slider--next')
    expect(slider_next).to_have_attribute("role", "button")
    expect(slider_next).to_have_attribute("tabindex", "0")
    expect(slider_next).to_have_attribute("aria-label", "Next slide")

    # Modal Close
    close_button = page.locator('.close-button')
    expect(close_button).to_have_attribute("role", "button")
    expect(close_button).to_have_attribute("tabindex", "0")
    expect(close_button).to_have_attribute("aria-label", "Close modal")

    # News Feed items (checking first one)
    news_item = page.locator('.news-feed li').first
    expect(news_item).to_have_attribute("role", "button")
    expect(news_item).to_have_attribute("tabindex", "0")

    # 3. Visual Verification - Take a screenshot of the contact section
    # Need to navigate to Contact section.
    # Based on functions.js:
    # $('.side-nav li').click(...) -> updates content.
    # Contact is the last item (index 4).

    # Navigate to contact section
    contact_nav = page.locator('.side-nav li').nth(4)
    contact_nav.click()

    # Wait for transition (functions.js has delays)
    page.wait_for_timeout(1000)

    page.screenshot(path="verification/accessibility_check.png")
    print("Verification successful!")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_accessibility(page)
        finally:
            browser.close()
