import type { ImageMetadata } from 'astro';
import kisetsu from '../assets/kisetsu.png';
import kisetsuClip from '../assets/kisetsu.mp4';
import tana from '../assets/tana.png';
import tanaClip from '../assets/tana.mp4';
import customiseFont from '../assets/mpv-customise-font.png';
import customiseFontClip from '../assets/mpv-customise-font.mp4';
import anilistUpdater from '../assets/mpv-anilist-updater.png';
import anilistUpdaterClip from '../assets/mpv-anilist-updater.mp4';
import trayWindows from '../assets/traytemp-windows.png';
import trayWindowsText from '../assets/traytemp-windows-text.png';
import trayKde from '../assets/traytemp-kde.png';
import trayKdeLight from '../assets/traytemp-kde-light.png';
import dimlyFlyout from '../assets/dimly.png';
import dimlySettings from '../assets/dimly-settings.png';
import dimlyWindowsFlyout from '../assets/dimly-windows.png';
import dimlyWindowsSettings from '../assets/dimly-windows-settings.png';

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
		],
	},
	{
		id: 'desktop',
		name: 'Desktop utilities',
		projects: [
			{
				name: 'TrayTemp',
				text: 'A tiny tray app that shows your CPU and GPU temperature. Hover over an icon for the current, minimum, maximum and average. Windows 10, Windows 11 and KDE Plasma.',
				shots: [
					[{ image: trayWindows, alt: 'TrayTemp as icons in the Windows tray' }],
					[{ image: trayWindowsText, alt: 'TrayTemp as text on the Windows taskbar' }],
					[{ image: trayKde, alt: 'TrayTemp in a dark KDE Plasma panel' }],
					[{ image: trayKdeLight, alt: 'TrayTemp in a light KDE Plasma panel' }],
				],
			},
			{
				name: 'dimly',
				text: 'A tray app that sets the brightness of external monitors and laptop displays, with schedules, presets and hotkeys. Windows only.',
				shots: [
					[
						{ image: dimlyFlyout, alt: 'The dimly flyout, with a brightness slider per display' },
						{ image: dimlySettings, alt: 'The dimly settings' },
					],
					[
						{ image: dimlyWindowsFlyout, alt: 'The flyout in the Windows 11 style' },
						{ image: dimlyWindowsSettings, alt: 'The settings in the Windows 11 style' },
					],
				],
			},
		],
	},
];
