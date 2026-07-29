class StorageManager {
    static getItems() {
        let stored = localStorage.getItem('app_items');
        if (!stored) {
            let initItems = DEFAULT_ITEMS.map(name => ({ name: name, usageCount: 0 }));
            this.saveItems(initItems);
            return initItems;
        }
        return JSON.parse(stored);
    }
    static saveItems(items) { localStorage.setItem('app_items', JSON.stringify(items)); }
    static getSortedItems() { return this.getItems().sort((a, b) => b.usageCount - a.usageCount); }
    static incrementUsage(name) {
        let items = this.getItems();
        let target = items.find(i => i.name === name);
        if (target) { target.usageCount++; this.saveItems(items); }
    }
    static addNewItem(name) {
        let items = this.getItems();
        if (!items.find(i => i.name === name)) {
            items.push({ name: name, usageCount: 0 });
            this.saveItems(items); return true;
        }
        return false;
    }
    static getSettings() {
        let settings = localStorage.getItem('app_settings');
        if(!settings) {
            let defaults = {};
            for (let key in SYSTEM_FEATURES) defaults[key] = SYSTEM_FEATURES[key].default;
            return defaults;
        }
        return JSON.parse(settings);
    }
    static updateSetting(key, value) {
        let settings = this.getSettings();
        settings[key] = value;
        localStorage.setItem('app_settings', JSON.stringify(settings));
    }
}
