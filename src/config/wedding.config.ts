export interface LocalizedText {
  bn: string;
  en: string;
}

export interface PersonInfo {
  name: LocalizedText;
  parents: LocalizedText;
  familyLine: LocalizedText;
}

export interface WeddingEventConfig {
  id: 'holud' | 'biye' | 'boubhat';
  title: LocalizedText;
  subtitle: LocalizedText;
  stallSign?: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  address: LocalizedText;
  mapsUrl: string;
  /** ISO 8601 datetime with timezone offset, e.g. "2027-02-18T16:00:00+06:00" */
  icsStartIso: string;
  /** ISO 8601 datetime with timezone offset */
  icsEndIso: string;
  description: LocalizedText;
}

export interface WeddingConfig {
  meta: {
    siteTitle: LocalizedText;
    siteDescription: LocalizedText;
  };
  hero: {
    topCaption: LocalizedText;
    welcomeSubtitle: LocalizedText;
    dateLabel: LocalizedText;
    venueLabel: LocalizedText;
    scrollCta: LocalizedText;
  };
  couple: {
    groom: PersonInfo;
    bride: PersonInfo;
  };
  hostFamilies: LocalizedText;
  invitation: {
    bismillahArabic: string;
    bismillahCaption: LocalizedText;
    title: LocalizedText;
    message: LocalizedText;
  };
  familySection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
  };
  eventsSection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
  };
  events: [WeddingEventConfig, WeddingEventConfig, WeddingEventConfig];
  countdown: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    /** Target wedding ceremony ISO datetime, e.g. "2027-02-19T19:00:00+06:00" */
    targetIso: string;
  };
  mainVenue: {
    badge: LocalizedText;
    name: LocalizedText;
    address: LocalizedText;
    dateTimeLine: LocalizedText;
    mapsUrl: string;
    icsStartIso: string;
    icsEndIso: string;
  };
  finale: {
    heading: LocalizedText;
    message: LocalizedText;
    datePlaceLine: LocalizedText;
    signOffPrefix: LocalizedText;
  };
  music: {
    /** Optional path in /public (e.g. "/music.mp3"). Falls back to built-in Web Audio melody if missing. */
    audioFileUrl: string;
  };
}

export const defaultWeddingConfig: WeddingConfig = {
  meta: {
    siteTitle: {
      bn: 'আরিয়ান ও মেহরিন — শুভ বিবাহের সাদর আমন্ত্রণ',
      en: 'Aryan & Mehrin — Wedding Invitation',
    },
    siteDescription: {
      bn: 'বাংলার রিকশা আর্টে সাজানো দুই পরিবারের পক্ষ থেকে শুভ বিবাহের সাদর নিমন্ত্রণ।',
      en: 'A Bangladeshi rickshaw-art inspired digital wedding invitation from both families.',
    },
  },
  hero: {
    topCaption: {
      bn: 'দুই পরিবারের পক্ষ থেকে',
      en: 'Together with their families',
    },
    welcomeSubtitle: {
      bn: 'তাদের বিয়ের অনুষ্ঠানে সাদর নিমন্ত্রণ',
      en: 'Cordially invite you to celebrate their wedding',
    },
    dateLabel: {
      bn: 'শুক্রবার · ১৯ ফেব্রুয়ারি ২০২৭',
      en: 'Friday · 19 February 2027',
    },
    venueLabel: {
      bn: 'দ্য অলিভস, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
      en: 'The Olives, Banani, Dhaka 1213, Bangladesh',
    },
    scrollCta: {
      bn: 'নিচে স্ক্রল করুন',
      en: 'Scroll Down',
    },
  },
  couple: {
    groom: {
      name: {
        bn: 'আরিয়ান',
        en: 'Aryan',
      },
      parents: {
        bn: 'জনাব হামিদুর রহমান ও জনাবা তাসলিমা রহমানের পুত্র',
        en: 'Son of Mr. Hamidur Rahman & Mrs. Taslima Rahman',
      },
      familyLine: {
        bn: 'জামান পরিবার',
        en: 'Zaman Family',
      },
    },
    bride: {
      name: {
        bn: 'মেহরিন',
        en: 'Mehrin',
      },
      parents: {
        bn: 'জনাব ইকবাল চৌধুরী ও জনাবা ফারহানা চৌধুরীর কন্যা',
        en: 'Daughter of Mr. Iqbal Chowdhury & Mrs. Farhana Chowdhury',
      },
      familyLine: {
        bn: 'চৌধুরী পরিবার',
        en: 'Chowdhury Family',
      },
    },
  },
  hostFamilies: {
    bn: 'জামান ও চৌধুরী পরিবার',
    en: 'The Zaman & Chowdhury Families',
  },
  invitation: {
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahCaption: {
      bn: 'পরম করুণাময় আল্লাহর নামে',
      en: 'In the name of Allah, the Most Gracious, the Most Merciful',
    },
    title: {
      bn: 'সাদর নিমন্ত্রণ',
      en: 'Cordial Invitation',
    },
    message: {
      bn: 'পরম করুণাময় মহান আল্লাহর অশেষ মেহেরবানীতে আরিয়ান ও মেহরিনের শুভ বিবাহ অনুষ্ঠানের আয়োজন করা হয়েছে। উক্ত আনন্দঘন অনুষ্ঠানে আপনার ও আপনার পরিবারের সাদর উপস্থিতি ও আন্তরিক দোয়া আমাদের একান্ত কাম্য।',
      en: 'With the infinite mercy of Almighty Allah, the wedding ceremony of Aryan & Mehrin has been arranged. Your gracious presence and heartfelt prayers with your family are earnestly requested.',
    },
  },
  familySection: {
    eyebrow: {
      bn: 'দুই পরিবারের পক্ষ থেকে',
      en: 'From Both Families',
    },
    heading: {
      bn: 'দুই ঘর, এক উৎসব',
      en: 'Two Homes, One Celebration',
    },
  },
  eventsSection: {
    eyebrow: {
      bn: 'আনন্দের তিন দিন',
      en: 'Three Days of Joy',
    },
    heading: {
      bn: 'অনুষ্ঠানসূচি',
      en: 'Wedding Events',
    },
  },
  events: [
    {
      id: 'holud',
      title: {
        bn: 'গায়ে হলুদ',
        en: 'Gaye Holud',
      },
      subtitle: {
        bn: 'হলুদ, গান আর হাসি মুখে শুরু হোক এক নতুন অধ্যায়',
        en: 'Turmeric, songs & smiles to begin a new chapter',
      },
      stallSign: {
        bn: 'গায়ের হলুদ ও গান',
        en: 'Holud & Folk Evening',
      },
      date: {
        bn: 'বৃহস্পতিবার · ১৮ ফেব্রুয়ারি ২০২৭',
        en: 'Thursday · 18 February 2027',
      },
      time: {
        bn: 'বিকেল ৫টা থেকে',
        en: '5:00 PM Onwards',
      },
      venue: {
        bn: 'গুলশান কমিউনিটি কনভেনশন',
        en: 'Gulshan Community Convention',
      },
      address: {
        bn: 'প্লট ১, রোড ১১৩, গুলশান-২, ঢাকা ১২১২',
        en: 'Plot 1, Road 113, Gulshan-2, Dhaka 1212',
      },
      mapsUrl: 'https://maps.google.com/?q=Gulshan+2+Dhaka+1212+Bangladesh',
      icsStartIso: '2027-02-18T17:00:00+06:00',
      icsEndIso: '2027-02-18T22:30:00+06:00',
      description: {
        bn: 'আরিয়ান ও মেহরিনের গায়ে হলুদ অনুষ্ঠান — গুলশান কমিউনিটি কনভেনশন।',
        en: 'Gaye Holud ceremony of Aryan & Mehrin at Gulshan Community Convention.',
      },
    },
    {
      id: 'biye',
      title: {
        bn: 'বিয়ে',
        en: 'Biye (Wedding)',
      },
      subtitle: {
        bn: 'পরিবারের মিলন ও বিয়ের পবিত্র বন্ধন',
        en: 'Union of families & the sacred bond of marriage',
      },
      date: {
        bn: 'শুক্রবার · ১৯ ফেব্রুয়ারি ২০২৭',
        en: 'Friday · 19 February 2027',
      },
      time: {
        bn: 'সন্ধ্যা ৭টা থেকে',
        en: '7:00 PM Onwards',
      },
      venue: {
        bn: 'দ্য অলিভস',
        en: 'The Olives',
      },
      address: {
        bn: 'বনানী, ঢাকা ১২১৩',
        en: 'Banani, Dhaka 1213',
      },
      mapsUrl: 'https://maps.google.com/?q=The+Olives+Banani+Dhaka+1213+Bangladesh',
      icsStartIso: '2027-02-19T19:00:00+06:00',
      icsEndIso: '2027-02-19T23:30:00+06:00',
      description: {
        bn: 'আরিয়ান ও মেহরিনের শুভ বিবাহ অনুষ্ঠান — দ্য অলিভস, বনানী।',
        en: 'Wedding ceremony of Aryan & Mehrin at The Olives, Banani, Dhaka.',
      },
    },
    {
      id: 'boubhat',
      title: {
        bn: 'বউভাত',
        en: 'Boubhat (Reception)',
      },
      subtitle: {
        bn: 'নতুন বধূকে বরণ, আর প্রিয়জনদের নিয়ে আনন্দভোজ',
        en: 'Welcoming the bride & a joyful feast with loved ones',
      },
      date: {
        bn: 'রবিবার · ২১ ফেব্রুয়ারি ২০২৭',
        en: 'Sunday · 21 February 2027',
      },
      time: {
        bn: 'সন্ধ্যা সাড়ে ৭টা থেকে',
        en: '7:30 PM Onwards',
      },
      venue: {
        bn: 'গ্র্যান্ড বলরুম, দ্য ওয়েস্টিন',
        en: 'Grand Ballroom, The Westin',
      },
      address: {
        bn: 'গুলশান-২, ঢাকা',
        en: 'Gulshan-2, Dhaka',
      },
      mapsUrl: 'https://maps.google.com/?q=The+Westin+Dhaka+Gulshan+2',
      icsStartIso: '2027-02-21T19:30:00+06:00',
      icsEndIso: '2027-02-21T23:30:00+06:00',
      description: {
        bn: 'আরিয়ান ও মেহরিনের বউভাত অনুষ্ঠান — গ্র্যান্ড বলরুম, দ্য ওয়েস্টিন।',
        en: 'Boubhat reception of Aryan & Mehrin at Grand Ballroom, The Westin Dhaka.',
      },
    },
  ],
  countdown: {
    eyebrow: {
      bn: 'শুভ লগ্নের অপেক্ষায়',
      en: 'Awaiting the Auspicious Moment',
    },
    heading: {
      bn: 'দিন গুনছি',
      en: 'Counting the Days',
    },
    targetIso: '2027-02-19T19:00:00+06:00',
  },
  mainVenue: {
    badge: {
      bn: 'অনুষ্ঠানস্থল',
      en: 'Venue',
    },
    name: {
      bn: 'দ্য অলিভস',
      en: 'The Olives',
    },
    address: {
      bn: 'দ্য অলিভস, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
      en: 'The Olives, Banani, Dhaka 1213, Bangladesh',
    },
    dateTimeLine: {
      bn: 'বিয়ের মূল অনুষ্ঠান · ১৯ ফেব্রুয়ারি ২০২৭ · সন্ধ্যা ৭টা',
      en: 'Main Wedding Ceremony · 19 February 2027 · 7:00 PM',
    },
    mapsUrl: 'https://maps.google.com/?q=The+Olives+Banani+Dhaka+1213+Bangladesh',
    icsStartIso: '2027-02-19T19:00:00+06:00',
    icsEndIso: '2027-02-19T23:30:00+06:00',
  },
  finale: {
    heading: {
      bn: 'আপনার উপস্থিতির অপেক্ষায় রইলাম',
      en: 'Awaiting Your Gracious Presence',
    },
    message: {
      bn: 'আপনার উপস্থিতি আমাদের আনন্দকে পূর্ণ করবে',
      en: 'Your presence will make our celebration complete',
    },
    datePlaceLine: {
      bn: '১৯ · ০২ · ২০২৭ · ঢাকা',
      en: '19 · 02 · 2027 · Dhaka',
    },
    signOffPrefix: {
      bn: 'ভালোবাসাসহ,',
      en: 'With love,',
    },
  },
  music: {
    audioFileUrl: '/music.m4a',
  },
};

