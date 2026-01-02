document.addEventListener('alpine:init', () => {
	Alpine.data('app', () => ({
		players: [
			{name: 'Harald', active: true, position: 0},
			{name: 'Marion', active: true, position: 1},
			{name: 'Gast 1', active: false, position: 2},
			{name: 'Gast 2', active: false, position: 3},
		],

		get playersSorted() {
			return this.players.toSorted((p1, p2) => p1.position - p2.position);
		},

        isMixing: false,

		mix() {
			this.players.forEach((p) => {
				p.position = Math.random();
			});
            this.isMixing = true;
            window.setTimeout(() => this.isMixing = false, 300);
		},
	}));
});
