# Deployment

The site is a static build served by nginx in a container. Coolify builds the `Dockerfile` and runs it on NEI's server.

## How it works

1. `Dockerfile` installs dependencies, runs `pnpm build`, and copies `dist/` into an `nginxinc/nginx-unprivileged` image.
2. `nginx.conf` replaces the default server. It listens on port 8080, serves `dist/`, and sets the security headers (`Content-Security-Policy`, `Referrer-Policy`, `X-Content-Type-Options` and `Permissions-Policy`).
3. The image has no health check. Coolify builds the image first, so a build that fails never replaces the running container.
4. Coolify rebuilds and redeploys the container when the GitHub App webhook reports a push to `main`. A promotion pull request from `dev` to `main` is the only way to change `main`, so merging it deploys the site. It does not create a release.

## Check a build locally

```sh
docker build -t nei-talks-web .
docker run --rm -p 8080:8080 nei-talks-web
```

Open <http://localhost:8080/> and <http://localhost:8080/en/>.

## Set up Coolify

Do this once. It needs Coolify access and a chosen domain.

1. Create an application from the GitHub App source, for this repository, branch `main`.
2. Set the build pack to **Dockerfile** and **Ports Exposes** to `8080`. Coolify sends traffic to the port in this setting and ignores `EXPOSE` in the `Dockerfile`. A wrong port gives a 502 error after a deploy that looks successful. Save, then redeploy, because the port only reaches the proxy on a new deploy.
3. Set the domain (`neitalks.nei-isep.org`) and turn on HTTPS.
4. Turn on automatic deployment on push, through the GitHub App webhook.
5. Leave Coolify's health check off. The image has no health check, so a deploy does not wait for one.

No environment variables or secrets are needed.

## Roll back

1. Open the application in Coolify and select **Deployments**.
2. Select the last good deployment and redeploy it.
3. Then fix `main`: open a pull request into `dev` that reverts the change, and promote it. Until then, the next push to `main` deploys the broken code again.

## Server memory

NEI's server is short on memory. `pnpm build` peaked at about 440 MB of memory on a developer machine (it resizes the speaker photos), and the running nginx container used about 12 MB. If the build on the server fails for lack of memory, build the image in GitHub Actions and make Coolify pull it, as `fallstack-app` does.

## Content Security Policy

`nginx.conf` allows scripts, images, fonts and connections from the same origin only. It also allows inline styles, because Astro inlines the scoped styles of each page. Do not add an inline script or a script from another origin. `astro.config.mjs` sets `assetsInlineLimit: 0`, so that Astro writes every script as a file. A change that needs another origin must also change the policy in `nginx.conf`.

## Not done yet

The language redirect rules (issue #15) are not part of `nginx.conf`.
