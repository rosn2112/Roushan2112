from playwright.sync_api import sync_playwright

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        try:
            page.goto("http://localhost:8000")
            print("Loaded page.")

            # Click Contact in side nav (5th item, index 4)
            contact_nav = page.locator(".side-nav li").nth(4)
            print(f"Clicking navigation item: {contact_nav.inner_text()}")
            contact_nav.click()

            # Wait for transition (at least 2 seconds)
            page.wait_for_timeout(2000)

            # Verify class
            section = page.locator(".l-main-content .l-section").nth(4)
            classes = section.get_attribute("class")
            print(f"Contact section classes: {classes}")

            # Scroll to contact card
            contact_card = page.locator(".contact-card")
            try:
                contact_card.scroll_into_view_if_needed(timeout=2000)
            except:
                print("Could not scroll to contact card (might be hidden)")

            # Inject Visualization
            print("Injecting visual helpers for aria-labels...")
            page.evaluate("""
                const links = document.querySelectorAll('.contact-card a');
                links.forEach(link => {
                    const label = link.getAttribute('aria-label');
                    if (label) {
                        link.style.border = '2px solid #00ff00';
                        link.style.position = 'relative';
                        link.style.display = 'inline-block';

                        const tip = document.createElement('div');
                        tip.textContent = label;
                        tip.style.position = 'absolute';
                        tip.style.bottom = '130%';
                        tip.style.left = '50%';
                        tip.style.transform = 'translateX(-50%)';
                        tip.style.background = '#00ff00';
                        tip.style.color = '#000';
                        tip.style.padding = '4px 8px';
                        tip.style.borderRadius = '4px';
                        tip.style.fontSize = '12px';
                        tip.style.whiteSpace = 'nowrap';
                        tip.style.fontWeight = 'bold';
                        tip.style.zIndex = '9999';
                        tip.style.boxShadow = '0 2px 4px rgba(0,0,0,0.5)';

                        link.appendChild(tip);
                    }
                });
            """)

            # Short wait for rendering
            page.wait_for_timeout(500)

            # Screenshot
            if contact_card.is_visible():
                contact_card.screenshot(path="verification/contact_visual.png")
                print("📸 Screenshot saved to verification/contact_visual.png")
            else:
                print("⚠️ Contact card is not visible! Taking full page screenshot.")
                page.screenshot(path="verification/full_page_fallback.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_frontend()
