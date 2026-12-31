import type { ImageMetadata } from 'astro';
import kisetsu from '../assets/kisetsu.png';
import kisetsuClip from '../assets/kisetsu.mp4';
import tana from '../assets/tana.png';
import tanaClip from '../assets/tana.mp4';
import expressiveOsc from '../assets/clips/expressive-osc.png';
import expressiveOscClip from '../assets/clips/expressive-osc.mp4';
import customiseFont from '../assets/clips/mpv-customise-font.png';
import customiseFontClip from '../assets/clips/mpv-customise-font.mp4';
import anilistUpdater from '../assets/clips/mpv-anilist-updater.png';
import anilistUpdaterClip from '../assets/clips/mpv-anilist-updater.mp4';
import subtitleSearch from '../assets/mpv-subtitle-search.webp';
import oped from '../assets/clips/mpv-oped.png';
import opedClip from '../assets/clips/mpv-oped.mp4';
import trayTemp from '../assets/traytemp.png';
import trayTempClip from '../assets/traytemp.mp4';
import dimly from '../assets/dimly.png';
import dimlyClip from '../assets/dimly.mp4';
import kdeExpressive from '../assets/kde-expressive.png';
import kdeExpressiveClip from '../assets/kde-expressive.mp4';

export const github = 'https://github.com/AzuredBlue';

export interface Shot {
	image: ImageMetadata;
	alt: string;
}

export interface Project {
	name: string;
	text: string;
	/** Rows of screenshots, for a project without a clip */
	shots?: Shot[][];
	/** A short silent 16:9 video that covers the preview, with a still shown until it plays */
	clip?: { src: string; still: ImageMetadata; alt: string };
}

export const groups: { id: string; name: string; projects: Project[] }[] = [
	{
		id: 'anime',
		name: 'Anime',
		projects: [
			{
				name: 'kisetsu',
				text: 'Reads your AniList watching list and has qBittorrent download each new episode of your seasonal anime. You rank the RSS feeds you prefer, and it falls back to the others when needed. Has a web UI. Windows and Linux.',
				clip: {
					src: kisetsuClip,
					still: kisetsu,
					alt: 'A show being opened and edited in kisetsu, its new episode found and downloaded, then the calendar and the settings',
				},
			},
			{
				name: 'tana',
				text: 'A Jellyfin-like desktop app that shows the anime you have downloaded, each matched to its AniList entry. Click a show to play its next episode. Windows and Linux.',
				clip: {
					src: tanaClip,
					still: tana,
					alt: 'Browsing the tana library, opening a show and playing its next episode',
				},
			},
			{
				name: 'expressive-osc',
				text: 'Material 3 Expressive controls for mpv, in the accent color of your desktop. Previews on the timeline, menus with search, and a layout you can rearrange in one config file.',
				clip: {
					src: expressiveOscClip,
					still: expressiveOsc,
					alt: 'The mpv controls in use: previews on the timeline, dragging it, then the subtitle, audio and episode menus',
				},
			},
			{
				name: 'mpv-customise-font',
				text: 'An mpv script that cycles subtitles between your favourite fonts, scaled to fit each file. It can change only the dialogue and leave signs and songs alone.',
				clip: {
					src: customiseFontClip,
					still: customiseFont,
					alt: 'The same subtitle line in six different fonts, one after another',
				},
			},
			{
				name: 'mpv-anilist-updater',
				text: 'An mpv script that updates your AniList progress from the file you are watching, once you are 85% of the way through. If it picks the wrong show, you can correct it from a menu in mpv.',
				clip: {
					src: anilistUpdaterClip,
					still: anilistUpdater,
					alt: 'The show being detected as it plays in mpv, then its AniList progress updating near the end of the episode',
				},
			},
			{
				name: 'mpv-subtitle-search',
				text: 'Search the subtitles in mpv and jump straight to a line you missed. With expressive-osc, the list follows the dialogue as the episode plays.',
				shots: [[{ image: subtitleSearch, alt: 'The subtitle search menu in mpv with the current line highlighted' }]],
			},
			{
				name: 'mpv-oped',
				text: 'An mpv script that finds the opening and ending of anime episodes by itself, marks them as chapters and shows a skip button.',
				clip: {
					src: opedClip,
					still: oped,
					alt: 'The opening and ending appearing as chapters on the mpv timeline, then the opening being skipped with the button',
				},
			},
		],
	},
	{
		id: 'desktop',
		name: 'Desktop utilities',
		projects: [
			{
				name: 'kde-expressive',
				text: 'A compact Material 3 Expressive theme for KDE Plasma that takes its colors from your wallpaper. Change the picture, and apps, titlebars and the panel change with it. Dark and light.',
				clip: {
					src: kdeExpressiveClip,
					still: kdeExpressive,
					alt: 'The desktop turning from pink to green to purple as the wallpaper changes, with Settings, Dolphin, the launcher and the calendar',
				},
			},
			{
				name: 'dimly',
				text: 'A tray app that sets the brightness of external monitors and laptop displays, with schedules, presets and hotkeys. Windows and KDE Plasma.',
				clip: {
					src: dimlyClip,
					still: dimly,
					alt: 'Two displays being dimmed and brightened from the dimly flyout, then by scrolling over the tray icon',
				},
			},
			{
				name: 'TrayTemp',
				text: 'A tiny tray app that shows your CPU and GPU temperature. Hover over an icon for the current, minimum, maximum and average. Windows 10, Windows 11 and KDE Plasma.',
				clip: {
					src: trayTempClip,
					still: trayTemp,
					alt: 'The CPU and GPU temperatures rising in the KDE Plasma tray, the details shown on hover, then the menu',
				},
			},
		],
	},
];
