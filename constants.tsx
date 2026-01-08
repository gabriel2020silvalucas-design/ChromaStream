
import { VideoItem, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  name: "Tertolt Prioss",
  handle: "@foluarter",
  bio: "Creator & Visual Artist",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8Hhj-Cxdef7Y5vlS4_fEKGn3gn528ZxbqZc4g2wXzhgDQGJcrJ2p-we4J8hd9-WLsLb1wiO4hEWI5hSeWolNzQjNh2QABdiHRRW-WOtA9DwExFeLZmzPona-AemAoPCU1FdvCG1uRdIP4941ciWxAfxBR2z2KNtw8nafuIbrAMLmKCqpD7d6gzYXbPH-hpFh-zBfQ8KTZUy39z88SWtb-ZC2j_s3PUq_pcdt9fx7pxHXYd6f9V1syUi8wNThOOL4c0rljFk_lDZHu",
  stats: {
    videos: "128",
    followers: "842K",
    following: "214"
  }
};

export const RECENT_UPLOADS: VideoItem[] = [
  {
    id: '1',
    title: 'Urban Athlete Life',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpGyBl4L_OPyrAAJWs08wxzoasQhdf8tIV-sMYkAaRska0NB_erZo5EFOyQNUOdsPFC6tRE4ErJDoWhQ7T7Yf-W5cGEZC3-0wO5a5EH9yTDduw_fBJssNIARgIZ7GTSavCyXOA5Cjsk0Us73bLiizdVKQXCEQ4P78_S2rLgCo4EeXqAHA8WxnX2HweNmuZQwp5hLMLqvGlKapq7vUZPk_d-3SwhfWqcKHxd4k2FtFnYnarGlfMd6N-BpuRmCdr6vK72u11bCvuwobg',
    views: '2.4k',
    author: 'Tertolt Prioss',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMWsl0axxpBjfNnXGPa4KD1ZGx3Pj8a-h3GaLd6lsM5eRnyIxBvxj7RQvs5p78W3r_kydqFw8L1HcTGhDSqKm2LP_N18tDau1nWKffduI4V_Yohfkmh7qzlgRbeCjgnrCdIRNmKBv1aslndeCmA4ZAOUi22MI5yE6_iN1tQlMtmkwr-o6WRBEIPAz0SvH_k-sfV4OWJvAc2aDws7wBqzbjghx0sRmLt81xnhTXvf7wPOuXd4rGke6U2edzQOWvItC75HQwWA6rbMk3'
  },
  {
    id: '2',
    title: 'Molecular Gastronomy',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtpVv_G06EeN-7fBHqV-xx4G0zV6L2PgPWFrNkfhMlukP4rjvAVOGFXxi9bcXfM5aSxlKFMvQSpirSdksurHv71M43tdUsu_EqgSp1FKnyZhemhvDiqfrfuryXs1eJLPoBjpu5Ac4C84plRCshBSZVA2TSJDCS1SXSPmN-XtzpMuXgHULGgiT7Kjc0Y8RtZCuXHerwKM4QyraKdFe6J3zDdBjfcR66m0HCqpmXNyh8iZQm4ExmcFQDsNVjDcquMEHgdC78L5vcycOE',
    views: '892',
    author: 'Tertolt Prioss',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0kp8UBG0dvT2FTIJ3w4xSeyFN2hUOrvU2Qp6KW9hYluFtTkXjqESmye9xpHoh0s4AUL45_EypdK43sbcKeheo3vU4VRnFlYvee0JY7Afts6Ce7pK8rtQJhJLtw3cF2mAMDcQpKpmqWrsT0aiOfdcH-IgkXQwrDKObQDfTXPYCZVwxpPhaQKLuv3yLgf9LWy8QI3L1PCGT52yDsABcjaGv5crUjx4v_Pf9sdipl7H2wGTWX-Ac548rc9z3yycFxTP3xHJXnXR-bnSA',
    isNew: true
  },
  {
    id: '3',
    title: 'Retro Tech Review',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQRpjT5CZEr7agAM5whek7FJ-po1gIaWRrYuG8lpG7JTfAevtr5Odg6CUyF4fSTqO3ho9Lt-Sl6UWMmv2i-lwVkipi_k0EqPYPSbAgdzgVJYSifgdCVcMtHR9KTqBnMxJHubIuwPoT-9Lf5p0GqhRN3_aJ1iDT0sYMVMGOCDITsfjzdKd-zbrOf5vQWYF795QjPLQzUlaOAtx4HOo_mxpaMQEA1NH-GHmmASlufnybdTSv5I_WgvDY0qCM1X-y9veO5C2p_f5dh6qj',
    views: '12k',
    author: 'Tertolt Prioss',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfJaq0HCkro7AcwbciP1E-txupjf6Aig5oa3GMGMxIkFcgzlGWwCQDEcjh5bYQ4XxOCbopPSnzTw9pEPEcgRyzhBGCJ6GlB3RNfK9l7wJlq5sX7uAouczA7EKDIUkDhv3G7BULE7MeYrpyH519M2rF7abVDAI2s7mCroJI3Gvyy50tWqD2eU2qdxx_V9UYV6ZFPWzgjL3NAWlMv9_4_Q7QkNkMXk2ssBXrFy-2ocXFdkrlOd0bJoELY3CSIkCoTCGXeGwwMQ36UyqU'
  },
  {
    id: '4',
    title: 'Light Painting 101',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMDdm8kjRqyktnYCNfaJYZAtN4SNsQNyKftAaoYKysuI4WMB3wpXoKodZ4TceE5NlU1POwxK8vggbCCUT8_jlK0yZS1QI0GNvqA6DqpC48INNVi3QCVDkNdbDRbjm4uFnutimRnkqPk0F66fLlMh4ONyfgRBNday5sXYia66hJKDBoGlROmxJSvRfbz7BvGvvN9yYSQMHQmB1i_0ZNVxPTL0VBTLXhSMkXUpwdVnMNAt3xgkw6VSh-YROTCMlG76AiIcCJJNyPs5xX',
    views: '5.1k',
    author: 'Tertolt Prioss',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPnm_ckPG6myREHiscCz3VHQNK8VBewSuNZdnRpUhfmuF-WQaeUs9s2zxHgA4blhUXdNSCT7yCs51U0oIxnWEte7ywsWaSTf5MOWEBR0wm6S6gWUAM9pxfB8PeBVmmtO6V36JzhQ8kJqRv-T3T6M9wTW-gOTy0pRUatyUGcOXUENjXDIcDTzD-gls8K-Hsf4x2XLJGCfMUHe8eKYht4TNVx2ypSI7DYDGcpehPRlj4758jO4asoQN0uJVfb_Jmpe8rh4oPgOvTC_to'
  }
];
