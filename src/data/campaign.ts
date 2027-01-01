interface CampaignAction {
	label: string;
	href: string;
}

export interface Campaign {
	label: string;
	title: string;
	date?: { iso: string; label: string };
	location?: string;
	description: string;
	note?: string;
	primary: CampaignAction;
	secondary?: CampaignAction;
}

export const memorial5k = {
	label: 'Inaugural fundraiser',
	title: 'MT Hearts Memorial 5K',
	date: { iso: '2027-06-19', label: 'Saturday, June 19, 2027' },
	location: 'Citrus High School in Inverness, Florida',
	description: '5K Run, 1-Mile Walk, Kids Fun Run, and Virtual Race',
	note: 'Proceeds after expenses support metastatic breast cancer research through METAvivor and students and families at Hernando Elementary School, with 50% directed to each.',
	primary: {
		label: 'Register for the 5K',
		href: 'https://runsignup.com/Race/FL/Inverness/MTHeartsMemorial5K',
	},
	secondary: {
		label: 'Make a donation',
		href: 'https://runsignup.com/Race/Donate/FL/Inverness/MTHeartsMemorial5K',
	},
} satisfies Campaign;

export const featuredCampaign: Campaign = memorial5k;
