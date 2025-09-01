class AppState {
    bodyColors = ['#000000', '#ffffff', '#f06400', '#32b019'];
    textColors = ['#000000', '#ffffff', '#f06400', '#32b019'];

    bodyColor = $state<(typeof this.bodyColors)[number]>(this.bodyColors[0]);
    textColor = $state<(typeof this.textColors)[number]>(this.textColors[0]);

    background = '/environment_inside.hdr';
    // background = '/environment_outside.hdr';
}

export const appState = new AppState();