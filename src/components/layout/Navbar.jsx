// src/components/layout/Navbar.jsx

// useState - lets us create "smart variables" that trigger a re-render when changed
// useEffect - lets us run code when the component first loads onto the screen
import { useState, useEffect } from 'react'

// Link - replaces <a> tag, navigates between pages WITHOUT refreshing the browser
// NavLink - same as Link but knows which page you're on, gives us "isActive" for styling
import { Link, NavLink } from 'react-router-dom'

// "export default" makes this component importable in other files like App.jsx
export default function Navbar() {

  // useState(false) creates a state variable starting as false
  // Returns two things: the variable itself + a function to update it
  // menuOpen - tracks whether the mobile hamburger menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false)

  // scrolled - tracks whether user has scrolled down the page
  // We use this to make the navbar border more visible on scroll
  const [scrolled, setScrolled] = useState(false)


  // useEffect with [] runs ONCE when the component first appears on screen
  // Like an "on mount" trigger
  useEffect(() => {

    // Every time user scrolls, check if they've gone more than 20px down
    // If yes → scrolled = true, if no → scrolled = false
    const handleScroll = () => setScrolled(window.scrollY > 20)

    // Tell the browser: "run handleScroll every time the user scrolls"
    window.addEventListener('scroll', handleScroll)

    // CLEANUP FUNCTION - runs when Navbar is removed from the page
    // Removes the scroll listener so it doesn't keep running in the background
    // Always clean up event listeners to avoid memory leaks
    return () => window.removeEventListener('scroll', handleScroll)

  }, []) // <- empty [] means "run this effect only once on mount"


  // Simple helper that sets menuOpen to false (closes the mobile menu)
  // Passed to every link's onClick so tapping a link auto-closes the dropdown
  const closeMenu = () => setMenuOpen(false)


  return (
    // "fixed top-0 left-0 right-0" - sticks navbar to top of screen, full width
    // "z-50"                        - layers it above everything else on the page
    // "h-16"                        - sets height to 64px
    // "flex items-center justify-between" - logo on left, links on right, both centered
    // "px-6"                        - horizontal padding (left and right spacing)
    // "bg-[#0a1e0f]/95"             - dark green background at 95% opacity (/95 = opacity)
    // "backdrop-blur-md"            - blurs content behind navbar = frosted glass effect
    // "border-b"                    - adds a border only on the bottom edge
    // "transition-all duration-300" - smoothly animates any property changes over 300ms
    // The ${} template literal lets us inject JavaScript into the className string
    // When scrolled=true → brighter border, when false → dimmer border
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6
        bg-[#0a1e0f]/95 backdrop-blur-md border-b transition-all duration-300
        ${scrolled
          ? 'border-green-bright/30'  // brighter border when user has scrolled
          : 'border-green-bright/10'  // dimmer border at the top of the page
        }`}
    >

      {/* ===================== LOGO ===================== */}
      {/* Link to="/" takes user to Home page on click     */}
      {/* onClick={closeMenu} also closes mobile menu      */}
      <Link
        to="/"
        onClick={closeMenu}
        className="flex items-center gap-3 no-underline"
      >
        {/* The green circular ring around the microscope icon */}
        {/* "w-10 h-10 rounded-full" - 40x40px perfect circle  */}
        {/* "border-2 border-green-bright" - the green border   */}
        {/* "flex-shrink-0" - stops circle squishing on narrow screens */}
        <div className="w-10 h-10 rounded-full border-2 border-green-bright flex items-center justify-center flex-shrink-0">
          <svg
            width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="#3aaa52" strokeWidth="1.5"
          >
            <rect x="9" y="2" width="6" height="14" rx="3" />
            <path d="M7 16l-2 6h14l-2-6" />
            <line x1="5" y1="22" x2="19" y2="22" />
          </svg>
        </div>

        {/* Brand text block next to the ring */}
        <div>
          {/* "text-[0.75rem]" - arbitrary value, square brackets let us use exact sizes */}
          {/* "tracking-[0.15em]" - letter spacing, also using arbitrary value syntax    */}
          {/* "text-green-bright" - our custom color defined in tailwind.config.js        */}
          <p className="font-mono text-[0.75rem] font-bold text-green-bright tracking-[0.15em] leading-tight">
            M.U.T.M.L.S.A
          </p>

          {/* "text-white/40" - white text at 40% opacity, the /40 is Tailwind's opacity modifier */}
          <p className="font-body text-[0.6rem] font-light text-white/40 tracking-wide">
            Murang'a University of Technology
          </p>
        </div>
      </Link>


      {/* ===================== DESKTOP LINKS =====================     */}
      {/* "hidden md:flex" - hidden on mobile, flex on screens 768px+  */}
      {/* "md:" is Tailwind's responsive prefix — applies at medium breakpoint and above */}
      <ul className="hidden md:flex items-center gap-1 list-none">

        {/* .map() loops through NAV_LINKS array and renders a NavLink for each item */}
        {/* Cleaner than writing each link manually                                  */}
        {NAV_LINKS.map((link) => (

          // "key={link.label}" - React needs a unique key on each item in a list
          // so it can track which item is which when re-rendering
          <li key={link.label}>

            {/* NavLink passes "isActive" as a parameter to the className function  */}
            {/* isActive is automatically true when you're on that link's page      */}
            {/* Example: if you're on /about, the About link's isActive = true      */}
            <NavLink
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                // Ternary operator = shorthand if/else:  condition ? "if true" : "if false"
                // Active link → bright green
                // Inactive link → dim white, turns green on hover
                `text-[0.8rem] px-3 py-2 rounded-sm transition-colors duration-200 font-body tracking-wide
                ${isActive
                  ? 'text-green-bright'
                  : 'text-white/60 hover:text-green-bright'
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}

        {/* JOIN US - CTA Button, separated from the nav links */}
        <li>
          {/* "to='/#join'" - goes to Home page and scrolls to element with id="join" */}
          {/* "ml-2" - small left margin to separate from last nav link               */}
          {/* "hover:bg-[#48cc63]" - lighter green on hover, arbitrary value syntax   */}
          <Link
            to="/#join"
            className="ml-2 bg-green-bright text-brand-black font-semibold text-[0.78rem]
              tracking-wider px-4 py-2 rounded-sm hover:bg-[#48cc63] transition-colors duration-200"
          >
            Join Us
          </Link>
        </li>
      </ul>


      {/* ===================== HAMBURGER BUTTON (mobile only) ===================== */}
      {/* "md:hidden" - only visible below 768px, hidden on desktop                 */}
      {/* "onClick={() => setMenuOpen(!menuOpen)}" - the ! flips the boolean        */}
      {/* If menuOpen is false → becomes true. If true → becomes false. Toggles.    */}
      {/* "aria-label" - accessibility label for screen readers (no visible text)   */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden flex flex-col gap-[5px] p-1 bg-transparent border-none cursor-pointer"
        aria-label="Toggle menu"
      >
        {/* THREE BARS that animate into an X when menu is open */}

        {/* TOP BAR - moves DOWN and rotates 45° to form top of the X  */}
        {/* "translate-y-[7px] rotate-45" shifts it down then tilts it */}
        <span
          className={`block w-6 h-0.5 bg-white rounded transition-transform duration-300
            ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
        />

        {/* MIDDLE BAR - simply fades out (disappears) when menu opens */}
        <span
          className={`block w-6 h-0.5 bg-white rounded transition-opacity duration-300
            ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
        />

        {/* BOTTOM BAR - moves UP and rotates -45° to form bottom of the X */}
        {/* "-translate-y-[7px] -rotate-45" shifts up then tilts opposite  */}
        <span
          className={`block w-6 h-0.5 bg-white rounded transition-transform duration-300
            ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
        />
      </button>


      {/* ===================== MOBILE DROPDOWN MENU =====================         */}
      {/* "fixed top-16" - sits right below the navbar (navbar height = 64px=h-16) */}
      {/* "flex flex-col gap-4" - stacks all links vertically with spacing         */}
      {/* "transition-all duration-300" - smoothly animates open and close         */}
      {/*                                                                           */}
      {/* When menuOpen = TRUE:                                                     */}
      {/*   "opacity-100"          → fully visible                                 */}
      {/*   "translate-y-0"        → in its natural position                       */}
      {/*   "pointer-events-auto"  → links are clickable                           */}
      {/*                                                                           */}
      {/* When menuOpen = FALSE:                                                    */}
      {/*   "opacity-0"            → invisible                                     */}
      {/*   "-translate-y-2"       → shifted up slightly (slide-in effect)         */}
      {/*   "pointer-events-none"  → NOT clickable even though it exists in DOM    */}
      {/*    ↑ IMPORTANT: without this, invisible links could still be tapped      */}
      <div
        className={`md:hidden fixed top-16 left-0 right-0 bg-[#0a1e0f]/98
          border-b border-green-bright/20 flex flex-col px-6 py-5 gap-4
          transition-all duration-300 z-40
          ${menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
      >
        {/* Same .map() loop as desktop, renders a NavLink for each item */}
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            onClick={closeMenu} // closes the dropdown when a link is tapped
            className={({ isActive }) =>
              `text-base font-body tracking-wide transition-colors duration-200
              ${isActive ? 'text-green-bright' : 'text-white/70 hover:text-green-bright'}`
            }
          >
            {link.label}
          </NavLink>
        ))}

        {/* Mobile Join Us button - full width, sits at the bottom of the dropdown */}
        <Link
          to="/#join"
          onClick={closeMenu}
          className="bg-green-bright text-brand-black font-semibold text-sm
            text-center px-4 py-3 rounded-sm hover:bg-[#48cc63] transition-colors duration-200 mt-2"
        >
          Join Us
        </Link>
      </div>

    </nav>
  )
}


// ===================== NAV LINKS DATA =====================
// Defined OUTSIDE the component on purpose:
// If it were inside, React would recreate this array on every single render (wasteful)
// Outside the function = created once, reused forever
//
// To add a new page: just add a new object here { label: 'X', to: '/x' }
// The .map() loop above will automatically pick it up — no other changes needed
// This is "separation of data from UI" — keep content out of your JSX
const NAV_LINKS = [
  { label: 'Home',       to: '/'          },
  { label: 'About',      to: '/about'     },
  { label: 'Leadership', to: '/executive' },
  { label: 'Events',     to: '/events'    },
  { label: 'Gallery',    to: '/gallery'   },
  { label: 'Resources',  to: '/resources' },
]