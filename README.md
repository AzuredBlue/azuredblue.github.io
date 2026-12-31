# azuredblue.github.io

My personal site, with my projects grouped by type: https://azuredblue.github.io

It is a single static page built with [Astro](https://astro.build), dark by default with a light mode. Previews play when you hover over a project, or while they are on screen on a phone.

## Development

Needs [Bun](https://bun.sh) and Node 22.23.4 or newer.

The clips of the mpv scripts are on the `media` branch, so that a clone with `--single-branch` does not download them. The build needs them:

```sh
git clone --single-branch https://github.com/AzuredBlue/azuredblue.github.io
cd azuredblue.github.io
git fetch --depth 1 origin media && mkdir -p src/assets/clips && git archive FETCH_HEAD | tar x -C src/assets/clips
bun install
bun run dev      # http://localhost:4321
bun run build    # outputs to dist/
```
