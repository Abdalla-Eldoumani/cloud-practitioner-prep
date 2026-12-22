# Security policy

This is a static site with no backend, no accounts, and no tracking. Progress stays in the visitor's
browser. Some things are still worth reporting: a way to run a script through something the site
shows, an unsafe link, or a vulnerable package that ends up in the built site.

## Reporting a problem

Please don't open a public issue. Write to the email address on the maintainer's GitHub profile, and
say what you found, how to reproduce it, and what it lets somebody do. You should have an answer
within a few days.

Fixes go to `main`, and the site is deployed from there. There are no other supported versions.

## Headers

In production the site sends a Content-Security-Policy that allows nothing from other sites, HSTS,
`nosniff`, a ban on framing, a same-origin opener policy, and a permissions policy that turns off
the camera, the microphone, location, and other things it does not use. They are in `vercel.json`,
with a copy in `public/_headers` for hosts that read that file.

`script-src` allows `'unsafe-inline'`, because the build writes small inline scripts into every page
and one header for the whole site cannot list a hash for each of them. The site never turns input
into HTML. A search or an imported progress file is only ever shown as text.
