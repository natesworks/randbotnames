const Offsets =
{
    HomePageStartGame: 0x41c8d4,
    LogicLocalizationGetString: 0x6b303c
};

const possibleBotNames = ["loky", "sahar", "mroc", "croc", "KTR", "Flickz", "Interlastic", "Mold in my balls", "tomar753", "terpy", "Hallo", "free leon", "ваня кек", "smw1", "Luna", "Hyra", "Juan Carlos", "Pituś", "Blast", "JordiTheCat", "TID_BOT_69", "Switly", "Tufa", "Trypix"];
const base = Process.getModuleByName("libg.so").base;

function getBotNames() {
    const shuffled = [...possibleBotNames];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = temp;
    }

    return shuffled.slice(0, 9);
}

Interceptor.attach(base.add(Offsets.HomePageStartGame), {
    onEnter: function (args) {
        botNames = getBotNames();
    }
});

Interceptor.attach(base.add(Offsets.LogicLocalizationGetString), {
    onEnter: function (args) {
        this.tid = args[0].readCString();
        if (this.tid.startsWith("TID_BOT_")) {
            let botIndex = parseInt(this.tid.slice(8), 10) - 1;
            args[0].writeUtf8String(botNames[botIndex]);
        }
    }
});
