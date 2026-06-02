import { App, PluginSettingTab, Setting } from 'obsidian';
import LatexExporterPlugin from './main';

export interface LatexExporterSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: LatexExporterSettings = {
	mySetting: 'default',
};

export class LatexExporterSettingTab extends PluginSettingTab {
	plugin: LatexExporterPlugin;

	constructor(app: App, plugin: LatexExporterPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc("It's a secret")
			.addText((text) =>
				text
					.setPlaceholder('Enter your secret')
					.setValue(this.plugin.settings.mySetting)
					.onChange(async (value) => {
						this.plugin.settings.mySetting = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
