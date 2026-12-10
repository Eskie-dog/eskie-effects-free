import { MODULE_NAME } from './settings.js';

export const database = {};

export async function createDatabase(moduleFolder) {

    const path = `${moduleFolder}/${MODULE_NAME}/assets`;

    database._templates = { 
    // Grid size, start point, end point
    default: [100, 0, 0],
    ranged: [200, 200, 200],
    ranged_01: [200, 0, 200],
    ranged_02: [200, 100, 200],
    line: [200, 200, 200],
    cone: [200, 0, 100],
    ray_01: [200, 0, 100],
    ray_02: [200, 0, 200],
    rope_attack: [200, 1000, 200],
    };
    //--------------------
    //AIR
    //--------------------
    database.air = {
        '01': {
            white: `${path}/Air/01/Air_01_White.webm`,
        },
        circle: {
            '01': {
                one_shot: {
                    white: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_30ft.webm`
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    }, 
                    white: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_30ft.webm`
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                white: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_90ft.webm`,
                },
            },
        },
        ray: {
            '01': {
                _template: 'ray_02',
                one_shot: {
                    white: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_90ft.webm`,
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    }, 
                    white: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_90ft.webm`,
                    },
                },
            },
            '02': {
                _template: 'ray_02',
                one_shot: {
                    white: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_90ft.webm`,
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    }, 
                    white: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_90ft.webm`,
                    },
                },
            },
        },
    };      
    //--------------------
    //ATTACK
    //--------------------
    database.attack = {
        melee: {
            generic: {
                '01': {
                    bludgeoning: {
                        heavy: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_03.webm`,
                                },
                            },
                        },
                    },
                    piercing: {
                        heavy: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Slow_02.webm`,
                                },
                            },
                        },
                        light: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Slow_02.webm`,
                                },
                            },
                        },
                        medium: {
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Slow_02.webm`,
                                },
                            },
                        },
                    },
                    slashing: {
                        heavy: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_03.webm`,
                                },
                            },
                        },
                    },
                },
            },
        },
        ranged: {
            arrow: {
                '01': {
                    _template: 'ranged',
                    physical: {
                        heavy: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_90ft.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_90ft.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_90ft.webm`,
                                },
                            },
                        },                                                   
                    },
                },
                circle: {
                    shower: {
                        _markers: {
                            loop: { start: 500, end: 1000 }
                        },                        
                        physical: {
                            one_shot: {
                                blue: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_60ft.webm`,
                                },
                            },
                            loop: {
                                blue: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_60ft.webm`,
                                },
                            },                            
                        },
                    },
                },
                cone: {
                    _template: 'cone',
                    thin: {
                        physical: {
                            blue: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_90ft.webm`,
                            },
                        },
                    },
                    wide: {
                        physical: {
                            blue: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_90ft.webm`,
                            },
                        },
                    },                    
                },
                ray: {
                    _template: 'ray_01',
                    physical: {
                        blue: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_90ft.webm`,
                        },
                    },
                },               
            },
        },        
        touch: {
            generic: {
                '01': {
                    blue: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Blue.webm`,
                },
            },
        },
    };  
    //--------------------
    //AURA
    //--------------------
    database.aura = {
        fire: {
            '01:': {
                orange: `${path}/Aura/Fire/Aura_Fire_01_Orange.webm`,
            },
        },
        generic: {
            '01': {
                inflow: {
                    white: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_White.webm`,
                },
                outflow: {
                    white: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_White.webm`
                },
            },
        },        
        twilight: {
            _markers: {
                loop: { start: 750, end: 3250 }
            },            
            '01': {
                blue: `${path}/Aura/Twilight/Aura_Twilight_01_Blue.webm`,
            },
        },        
        water: {
            '01:': {
                blue: `${path}/Aura/Water/Aura_Water_01_Blue.webm`,
            },
        },
        token: {
            generic: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 2500 }
                    },
                    red: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Red.webm`,
                },
                '02': {
                    _markers: {
                        loop: { start: 500, end: 2500 }
                    },
                    red: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Red.webm`,
                },
            },
            ribbon: {
                '01': {
                    purple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Purple.webm`,
                },
                '02': {
                    purple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Purple.webm`,
                },
            },
            twilight: {
                _markers: {
                    loop: { start: 750, end: 2250 }
                },                   
                '01': {
                    blue: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_01_Blue.webm`,
                },
            },            
        },
    };
    //--------------------
    //BUFF
    //--------------------
    database.buff = {
        one_shot: {
            attack: {
                red: `${path}/Buff/OneShot/Buff_Attack_Red.webm`,
            },
            defense: {
                blue: `${path}/Buff/OneShot/Buff_Defense_Blue.webm`,
            },
            health: {
                green: `${path}/Buff/OneShot/Buff_Health_Green.webm`,
            },
            simple: {
                green: `${path}/Buff/OneShot/Buff_Simple_Green.webm`,
            },
            sphere: {
                orange: `${path}/Buff/OneShot/Buff_Sphere_Orange.webm`,
            },
        },
        loop:{
           attack: {
                red: `${path}/Buff/Loop/Buff_Loop_Attack_Red.webm`,
            },
            defense: {
                blue: `${path}/Buff/Loop/Buff_Loop_Defense_Blue.webm`,
            },
            health: {
                green: `${path}/Buff/Loop/Buff_Loop_Health_Green.webm`,
            },
            simple: {
                green: `${path}/Buff/Loop/Buff_Loop_Simple_Green.webm`,
            },
            sphere: {
                orange: `${path}/Buff/Loop/Buff_Loop_Sphere_Orange.webm`,
            }, 
        },
    };
    //--------------------
    //BURN
    //--------------------
    database.burn = {
        embers: {
            orange: `${path}/Burn/Embers/Burn_Embers_Orange.webm`,
        },
        token_mask: {
            orange: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Slow.webm`,
                },        
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Slow_NoBase.webm`,
                    },
                },                           
            },
        },
    };
    //--------------------
    //CASTING
    //--------------------
    database.casting = {
        air: {
            '01': {
                center: {
                    one_shot: {
                        white: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        white: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        white: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        white: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_White.webm`,
                    },
                },
            },
        },
        arcane: {
            '01': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Blue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                        
                        blue: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Blue.webm`,                     
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Blue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                           
                        blue: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Blue.webm`,
                    },
                },
            },       
        },
        divine: {
            '01': {
                center: {
                    one_shot: {
                        yellow: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Yellow.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                           
                        yellow: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Yellow.webm`,
                    },
                },
                side: {
                    one_shot: {
                        yellow: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Yellow.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                           
                        yellow: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Yellow.webm`,
                    },
                },
            },          
        },
        nature: {
            '01': {
                center: {
                    one_shot: {
                        green: `${path}/Casting/Nature/01/Center/OneShot/Casting_Nature_01_Center_OneShot_Green.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 2250 },
                            forcedEnd: 2250,
                        },                           
                        green: `${path}/Casting/Nature/01/Center/Loop/Casting_Nature_01_Center_Loop_Green.webm`,
                    },
                },
                side: {
                    one_shot: {
                        green: `${path}/Casting/Nature/01/Side/OneShot/Casting_Nature_01_Side_OneShot_Green.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 2250 },
                            forcedEnd: 2250,
                        },                              
                        green: `${path}/Casting/Nature/01/Side/Loop/Casting_Nature_01_Side_Loop_Green.webm`,
                    },
                },
            },          
        },
        physical: {
            '01': {
                center: {
                    one_shot: {
                        white: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                           
                        white: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        white: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,
                        },                               
                        white: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_White.webm`,
                    },
                },
            },                                       
        }
    };
    //--------------------
    //CROSSHAIR
    //--------------------
    database.crosshair = {
        circle: {
            fantasy_01:{
                white:{
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_60ft.webm`,
                    },
                },
            },
        },
        cone:{
            thin:{
                fantasy_01:{
                    white:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_90ft.webm`,
                        },
                    },
                },
            },
            wide:{
                fantasy_01:{
                    white:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_90ft.webm`,
                        },
                    },
                },
            },
        },
        line:{
            generic_01:{
                white:{
                    '05ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_05ft.webm`,
                    '15ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_15ft.webm`,
                    '30ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_30ft.webm`,
                    '60ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_60ft.webm`,
                    '90ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_90ft.webm`,
                },
            },
        },
        ray:{
            fantasy_01:{
                white:{
                    full:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_90ft.webm`,
                    },
                    no_base:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_90ft.webm`,
                    },
                },
            },
        },
        rectangle:{
            fantasy_01:{
                white: {
                    full: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_40x20ft.webm`,
                    },
                    no_base: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_40x20ft.webm`,
                    },
                },
            },
        },        
        reticle: {
           generic_01: {
                white: `${path}/Crosshair/Reticle/Generic_01/Crosshair_Reticle_Generic_01_White.webm`,
           }, 
        },        
    };
    //--------------------
    //DAMAGE
    //--------------------
    database.damage = {
        bludgeoning: {
            '01': {
                yellow: `${path}/Damage/Bludgeoning/Damage_Bludgeoning_01_Yellow.webm`,
            },
        },
        piercing: {
            '01': {
                yellow: `${path}/Damage/Piercing/Damage_Piercing_01_Yellow.webm`,
            },
        },
        slashing: {
            '01': {
                yellow: `${path}/Damage/Slashing/Damage_Slashing_01_Yellow.webm`,
            },
        },
        critical: {
            '01': {
                red: `${path}/Damage/Critical/Damage_Critical_01_Red.webm`,
            },
        },
        acid: {
            '01': {
                green: `${path}/Damage/Acid/Damage_Acid_01_Green.webm`,
            },
        },
        cold: {
            '01': {
                blue: `${path}/Damage/Cold/Damage_Cold_01_Blue.webm`,
            },
        },
        electricity: {
            '01': {
                purple: `${path}/Damage/Electricity/Damage_Electricity_01_Purple.webm`,
            },
        },
        fire: {
            '01': {
                orange: `${path}/Damage/Fire/Damage_Fire_01_Orange.webm`,
            },
        },
        force: {
            '01': {
                white: `${path}/Damage/Force/Damage_Force_01_White.webm`,
            },
        },
        necrotic: {
            '01': {
                teal: `${path}/Damage/Necrotic/Damage_Necrotic_01_Teal.webm`,
            },
        },
        poison: {
            '01': {
                green: `${path}/Damage/Poison/Damage_Poison_01_Green.webm`,
            },
        },
        psychic: {
            '01': {
                pink: `${path}/Damage/Psychic/Damage_Psychic_01_Pink.webm`,
            },
        },
        radiant: {
            '01': {
                yellow: `${path}/Damage/Radiant/Damage_Radiant_01_Yellow.webm`,
            },
        },
        thunder: {
            '01': {
                lightpurple: `${path}/Damage/Thunder/Damage_Thunder_01_Lightpurple.webm`,
            },
        },
    };
    //--------------------
    //EMOTE
    //--------------------
    database.emote = {
        angry: { 
            '01': `${path}/Emote/Emote_Angry.webm`,
        },
        blush: { 
            '01': {
                 _markers: {
                    loop: { start: 500, end: 1000 }
                },
                red: `${path}/Emote/Emote_Blush_Red.webm`,
            },
        },
        cigarette: { 
            '01': `${path}/Emote/Emote_Cigarette.webm` 
        },
        cry: { 
            '01': `${path}/Emote/Emote_Cry.webm` 
        },
        disgusted: { 
            _markers: {
                loop: { start: 500, end: 1500 }
            },
            '01': `${path}/Emote/Emote_Disgusted.webm`,
        },
        drunk_bubbles: { 
            '01': `${path}/Emote/Emote_DrunkBubbles.webm` 
        },
        laugh: {
            '01': {
                blue: `${path}/Emote/Emote_Laugh_Blue.webm`,
                pink: `${path}/Emote/Emote_Laugh_Pink.webm`,
                yellow: `${path}/Emote/Emote_Laugh_Yellow.webm`,
            },
        },
        love: { 
            '01': `${path}/Emote/Emote_Love.webm` 
        },
        nervous: { 
            '01': `${path}/Emote/Emote_Nervous.webm` ,
        },
        shout: { 
            '01': `${path}/Emote/Emote_Shout.webm` 
        },
        soul_sucked: { 
            '01': `${path}/Emote/Emote_SoulSucked.webm` 
        },
        surprised: {
            _markers: {
                loop: { start: 200, end: 400 }
            },
            '01': `${path}/Emote/Emote_Surprised.webm`,
        },
    };
    //--------------------
    //ENVIRONMENT
    //--------------------
    database.environment = {
        beacon: {
            generic: {
                '01': {
                    _markers: {
                    loop: { start: 1500, end: 3000 }
                    },
                    blue: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Blue.webm`,
                },
            },
        },
        fog: {
            rolling: {
                '01': {
                    blue: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Blue_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Blue_Few.webm`,
                    },
                },
            },
        },
        lighting: {
            bokeh: {
                gold: {
                    few: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Few.webm`,
                    many: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Many.webm`,
                    large: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Large.webm`,
                },
            },
            glow: {
                stylized: {
                    circle: {
                        '01': {
                            orange: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Circle_01_Orange.webm`,
                        },
                    },
                    pentagon: {
                        '01': {
                            orange: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Pentagon_01_Orange.webm`,
                        },
                    },
                },
            },
            god_ray:{
                '01': {
                    white: `${path}/Environment/Lighting/God_Ray/GodRay_01_White.webm`,
                },
            },
            shine: {
                '01': {
                    gold: `${path}/Environment/Lighting/Shine/Shine_01_Gold.webm`,
                }, 
            },
        },
        portal: {   
            generic: {
                '01': {
                    center: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                purple: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Purple.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Purple_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                purple: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Purple.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Purple_NoBase.webm`,
                            },
                        },
                    },
                    side: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                purple: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Purple.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Purple_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                purple: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Purple.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Purple_NoBase.webm`,
                            },
                        },
                    },
                },
            },
            token: {
                enter: {
                    '01': {
                        center: {
                            white: `${path}/Environment/Portal/Token/Enter/01/Center/Environment_Portal_Token_Enter_01_Center.webm`,
                        },
                        side: {
                            white: `${path}/Environment/Portal/Token/Enter/01/Side/Environment_Portal_Token_Enter_01_Side.webm`,
                        },
                    },
                },
            },
        },   
        water: {
            ripples: {
                floating: {
                    '01': {
                        white: `${path}/Environment/Water/Ripples/Floating/Environment_Water_Ripples_Floating_01_White.webm`,
                    },
                },
            },
        },
        web: {
            '01': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    white: `${path}/Environment/Web/01/Environment_Web_01_Physical_White.webm`
                },
            },
        },        
        wisp: {
            '01': {
                blue: {
                    single: `${path}/Environment/Wisp/01/Environment_Wisp_01_Blue_Single.webm`,
                    few: `${path}/Environment/Wisp/01/Environment_Wisp_01_Blue_Few.webm`,
                },
            },
        },
    };
    //--------------------
    //FIRE
    //--------------------
    database.fire = {
        '01': {
            orange: `${path}/Fire/Fire_01/Fire_01_Orange.webm`,
        },
        '02': {
            orange: `${path}/Fire/Fire_02/Fire_02_Orange.webm`,
        },
        '03': {
            _markers: {
                loop: { start: 500, end: 1500 }
            },
            orange: `${path}/Fire/Fire_03/Fire_03_Orange.webm`,
        },
    };
    //--------------------
    //LIGHTNING
    //--------------------
    database.lightning = {
        '01': {
            blue: `${path}/Lightning/Lightning_01/Lightning_01_Blue.webm`,
        },
        '02': {
            blue: `${path}/Lightning/Lightning_02/Lightning_02_Blue.webm`,
        },
        '03': {
            blue: `${path}/Lightning/Lightning_03/Lightning_03_Blue.webm`,
        },
        '04': {
            blue: `${path}/Lightning/Lightning_04/Lightning_04_Blue.webm`,
        },
        lightning_bolt: {
            _template: 'line',
            blue: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_90ft.webm`,
            },
        },
    };
    //--------------------
    //NATURE
    //--------------------
    database.nature = {
        flower:{
            particle:{
                '01': {
                    pink: `${path}/Nature/Flower/Particle/Flower_Particle_01_Pink.webm`,
                },
            },
            rose: {
                '01': {
                    _markers: {
                        loop: { start: 2000, end: 2500 },
                        forcedEnd: 2500
                    },    
                    red: `${path}/Nature/Flower/Rose/01/Nature_Rose_01_Red.webm`,
                },
            },
            token_mask: {
                '01': {
                    red: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Red.webm`,
                },
                '01_reversed': {
                    red: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Reversed_Red.webm`,
                },
            },            
        },
        leaves: {
            particle: {
                '01': {
                    green: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_Green.webm`,
                },
            },
            token_mask: {
                '01': {
                    green: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Green.webm`,
                },
                '01_reversed': {
                    green: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_Green.webm`,
                },
            },
        },
        vine: {
                        normal: {
                '01': {
                    _markers: {
                        loop: { start: 750, end: 750 }    
                    },
                    physical: {
                        green: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Physical_Green.webm`,
                    },
                },
                attack: {
                    '01': {
                        _template: 'rope_attack',
                        physical: {
                            green: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Physical_Green_Normal_01.webm`,
                        },
                    },
                },
                circle: {
                    '01': {
                        _markers: {
                            loop: { start: 2500, end: 2500 }    
                        },
                        physical: {
                            green: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_30ft.webm`,
                            },
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        physical: {
                            normal: {
                                green: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_90ft.webm`,
                                },
                            },
                        },
                    }
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 1750, end: 2000 },
                            forcedEnd: 2000
                        },
                        physical: {
                            green: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Physical_Green.webm`,
                        },
                    },
                },
            },
        },        
    };
    //-------------------
    //OBJECTS
    //-------------------
    database.objects = {
        biological: {
            hand: {
                demon_hand: {
                    ranged: {
                        '01': {
                            _template: 'ranged_01',
                            physical: {
                                latch: {
                                    _markers: {
                                        loop: { start: 1500, end: 1500 },
                                        forcedEnd: 1500
                                    },                                    
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_90ft.webm`,
                                    },
                                },
                                normal: {
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_90ft.webm`,
                                    }, 
                                },
                            },
                        },
                    },
                },
                spectral_hand: {
                    ranged: {
                        '01': {
                            _template: 'ranged_01',                            
                            generic: {
                                latch: {
                                    _markers: {
                                        loop: { start: 1500, end: 1500 },
                                        forcedEnd: 1500
                                    },
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_90ft.webm`,
                                    },
                                },
                                normal: {
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_90ft.webm`,
                                    },
                                },
                            },
                        },
                    },
                },
            },
            tentacle: {
                '01': {
                    physical: {
                        loop: {
                            _markers: {
                                loop: { start: 1000, end: 3000 },
                            },                            
                            pink: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_03.webm`,
                            },
                        },
                        one_shot: {
                            pink: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_03.webm`,
                            },
                        },
                    },
                },
                attack: {
                    '01': {
                        physical: {
                            pink: `${path}/Objects/Biological/Tentacle/Attack/01/Physical/Objects_Biological_Tentacle_Attack_01_Physical_Pink_Normal_01.webm`,
                        },
                    },
                },
                circle: {
                    '01': {
                        physical: {
                            pink: `${path}/Objects/Biological/Tentacle/Circle/01/Physical/Objects_Biological_Tentacle_Circle_01_Physical_Pink.webm`,
                        },
                    },
                    ring: {
                        '01': {
                            physical: {
                                loop: {
                                    _markers: {
                                        loop: { start: 1000, end: 3000 },
                                    },      
                                    pink: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_30ft.webm`,
                                    },
                                },
                                one_shot: {
                                    pink: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_30ft.webm`,
                                    },
                                },
                            },
                        },
                    },
                },
                cone: {
                    thin: {
                        '01': {
                            _template: 'cone',
                            physical: {
                                pink: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_90ft.webm`,
                                },
                            },
                        },
                    },
                    wide: {
                        '01': {
                            _template: 'cone',
                            physical: {
                                pink: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_90ft.webm`,
                                },
                            },
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        physical: {
                            normal: {
                                pink: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_90ft.webm`,
                                },
                            },
                        },
                    },
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 2000, end: 2000 },
                            forcedEnd: 2000
                        },
                        physical: {
                            pink: `${path}/Objects/Biological/Tentacle/Token/01/Physical/Objects_Biological_Tentacle_Token_01_Physical_Pink.webm`,
                        },
                    },
                },
            },
        },
        chain: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    physical: {
                        iron: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Physical_Iron_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                '01': {
                    _template: 'ranged_01',                    
                    physical: {
                        iron: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_90ft.webm`,
                        },
                    },
                },
            },
            token: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },
                    physical: {
                        iron: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Physical_Iron.webm`,
                    },
                },
            },
        },
        crashing_weapon: {
            _markers: {
                loop: { start: 1000, end: 4000 }    
            },
            sword: {
                yellow: {
                    '01': `${path}/Objects/Crashing_Weapon/Sword/Crashing_Weapon_Sword_01_Yellow.webm`,
                    '02': `${path}/Objects/Crashing_Weapon/Sword/Crashing_Weapon_Sword_02_Yellow.webm`,
                },
            },
        },
        rope: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    physical: {
                        yellow: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Physical_Yellow_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                _template: 'ranged_01',
                '01': {
                    physical: {
                        yellow: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_90ft.webm`,
                        },
                    },
                },
            },
            token: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },                    
                    physical: {
                        yellow: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Physical_Yellow.webm`,
                    },
                },
            },
        },
    };
    //--------------------
    //PARTICLE
    //--------------------
    database.particle = {
        '01': {
            one_shot: {
                white: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_White.webm`,
            },
            loop: {
                white: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_White.webm`,
            },
        },
        '02': {
           white: `${path}/Particle/Particle_02/Particle_Loop_02_White.webm`,
        },
        '03': {
            white: `${path}/Particle/Particle_03/Particle_03_White.webm`,
        },
        '04': {
            white: `${path}/Particle/Particle_04/Particle_04_White.webm`,
        },
        '05': {
            orange: `${path}/Particle/Particle_05/Particle_05_Orange.webm`,
        },
        '06': {
            orange: `${path}/Particle/Particle_06/Particle_06_Orange.webm`,
        },
        '07': {
            orange: `${path}/Particle/Particle_07/Particle_07_Orange.webm`,
        },
        '08': {
            orange: `${path}/Particle/Particle_08/Particle_08_Orange.webm`,
        },
    };
    //--------------------
    //POISON
    //--------------------
    database.poison = {
        '01': {
            _markers: {
                loop: { start: 1500, end: 3000 }
            },
            green: {
                full: `${path}/Poison/01/Poison_01_Green.webm`,
                no_base: `${path}/Poison/01/Poison_01_Green_NoBase.webm`,
            },
        },
        circle: {
            '01': {
                green: `${path}/Poison/Circle/Poison_Circle_01_Green.webm`,
            },
        },
        token_mask: {
            '01': {
                _markers: {
                    loop: { start: 1500, end: 3000 }
                },
                green: {
                    full: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Green.webm`,
                    no_base: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Green_NoBase.webm`,
                },
            },
        },    
    };
    //--------------------
    //Pulse
    //--------------------
    database.pulse = {
        energy: {
            '01': {
                yellow: `${path}/Pulse/Energy_01/Energy_Pulse_01_Yellow.webm`,
            },
            '02': {
                fast: {
                    yellow: `${path}/Pulse/Energy_02/Energy_Pulse_02_Yellow_Fast.webm`,
                },
                slow: {
                    yellow: `${path}/Pulse/Energy_02/Energy_Pulse_02_Yellow_Slow.webm`,
                },
            },
            '03': {
                fast: {
                    yellow: `${path}/Pulse/Energy_03/Energy_Pulse_03_Yellow_Fast.webm`,
                },
                slow: {
                    yellow: `${path}/Pulse/Energy_03/Energy_Pulse_03_Yellow_Slow.webm`,
                },
            },
            '04': {
                yellow: `${path}/Pulse/Energy_04/Energy_Pulse_04_Yellow.webm`,
            },
        },
        filigree: {
            '01': {
                yellow: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Yellow.webm`,
            },
        },
    };
    //--------------------
    //SCREEN OVERLAY
    //--------------------
    database.screen_overlay = {
        bokeh:{
            gold: `${path}/Screen_Overlay/Bokeh/ScreenOverlay_Bokeh_Gold.webm`,
        },
        cinema_bars: {
            _markers: {
                loop: { start: 2000, end: 4000 }    
            },
            '01': `${path}/Screen_Overlay/Cinema_Bars/Cinema_Bars.webm`,
        },
        speed_lines: {
            center: {
                '01': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Black_01.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_White_01.webm`,
                },
                '02': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Black_02.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_White_02.webm`,
                },
            },
        },
        wind_lines: {
            '01': {
                white: `${path}/Screen_Overlay/Wind_Lines/ScreenOverlay_WindLines_01.webm`,
            },
        },
    };
    //--------------------
    //SLICE
    //--------------------
    database.slice = {
        '01': {
            white: {
                blue: `${path}/Slice/Slice_01/Slice_01_White_Blue.webm`,
            },
        },
    };
    //--------------------
    //SMOKE
    //--------------------
    database.smoke = {
        '01': {
            white: `${path}/Smoke/Smoke_01/Smoke_01_White.webm`,
        },
        '02': {
            white: `${path}/Smoke/Smoke_02/Smoke_02_White.webm`,
        },
        '03': {
            white: `${path}/Smoke/Smoke_03/Smoke_03_White.webm`,
        },
        '04': {
            _markers: {
                loop: { start: 1000, end: 2000 }
            },
            white: `${path}/Smoke/Smoke_04/Smoke_04_White.webm`,
        },
        '05': {
            white: `${path}/Smoke/Smoke_05/Smoke_05_White.webm`,
        },
        '06': {
            white: `${path}/Smoke/Smoke_06/Smoke_06_White.webm`,
        },
        '07': {
            white: `${path}/Smoke/Smoke_07/Smoke_07_White.webm`,
        },
        token_mask: {
            '01': {
                grey: `${path}/Smoke/Token_Mask/Smoke_TokenMask_01_Grey.webm`,
            },
        },        
    };
    //--------------------
    //SOUND
    //--------------------
    database.sound = {
        roar: {
            '01': `${path}/Sound/Roar/Roar_01.webm`,
        },
    };
    //--------------------
    //STAR
    //--------------------
    database.star = {
        '01': {
            white: `${path}/Star/Star_01/Star_01_White.webm`,
        },
        '02': {
            white: `${path}/Star/Star_02/Star_02_White.webm`,
        },
        '03': {
            white: `${path}/Star/Star_03/Star_03_White.webm`,
        },
        constellation: {
            line: {
                '01': {
                    _markers: {
                        loop: { start: 1250, end: 2250 }
                    },                      
                    blue: {
                        '05ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_05ft.webm`,
                        '15ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_15ft.webm`,
                        '30ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_30ft.webm`,
                        '60ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_60ft.webm`,
                        '90ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_90ft.webm`,
                    },
                },
            },
        },        
        shooting_star: {
            '01': {
                purple: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_Purple.webm`,
            },
        },
        twinkling_star: {
            '01': {
                white: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_White.webm`,
            },
            '02': {
                white: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_White.webm`,
            },
        },
    };
    //--------------------
    //SYMBOL   
    //--------------------
    database.symbol = {
        air: {
            '01': {
                _markers: {
                    loop: { start: 750, end: 1500 }
                },
                white: `${path}/Symbol/Air/01/Symbol_Air_01_White.webm`,
            },
        },
        animal: {
            bear: {
                red: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Red.webm`,
            },
            eagle: {
                purple: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Purple.webm`,
            },
            elk: {
                yellow: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Yellow.webm`,
            },
            tiger: {
                orange: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Orange.webm`,
            },
            wolf: {
                green: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Green.webm`,
            },
        },
        banner: {
            crown: {
               '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },   
                    blueyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_BlueYellow.webm`,
               }, 
            },
        },        
        constellation: {
            complete: {
                _markers: {
                    loop: { start: 1500, end: 2750 }
                },                  
                '01': {
                    balance: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Balance_Blue.webm`,
                    },
                },          
            },
            stars_only: {
                _markers: {
                    loop: { start: 1500, end: 2750 }
                },                   
                balance: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Balance_Blue.webm`,
                }
            },
            symbol_only: {
                '01': {
                    balance: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Balance_Blue.webm`,
                    },
                },
            },            
        },        
        evil_face: {
            '01': {
                _markers: {
                    loop: { start: 250, end: 750 }
                },
                purple: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Purple.webm`,
            },
        },        
        eye: {
            '01': {
                _markers: {
                    loop: { start: 1033, end: 1967 }
                },
                purple: `${path}/Symbol/Eye/01/Symbol_Eye_01_Purple.webm`,
            },
        },
        filigree: {
            '01': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                yellow: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Yellow.webm`,
            },
        },        
        skull: {
            poison: {
                _markers: {
                    loop: { start: 1033, end: 1967 }
                },
                green: `${path}/Symbol/Skull/Poison/Symbol_Skull_Poison_Green.webm`,
            },
        },
    };
    //--------------------
    //TEXTURE MASK
    //--------------------
    database.texture_mask = {
        energy: {
            '01': {
                green: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Green.webm`,
            },           
        },
        glitter: {
            '01': {
                white: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_White.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_White_Particles.webm`,
                },
            },
        },
        ink: {
            '01': {
                _markers: {
                    loop: { start: 3000, end: 6000 }
                },
                black: `${path}/Texture_Mask/Ink_Texture/Ink_Texture_01_Black.webm`,
            },
        },
        tile_base: {
            burn: {
                '01': {
                    fast: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Fast.webm`,
                    normal: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Normal.webm`,
                    slow: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Slow.webm`,
                },
            },
            flower: {
                '01': `${path}/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01.webm`,
                '01_reversed': `${path}/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01_Reversed.webm`,
            },
            leaves: {
                '01': `${path}/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01.webm`,
                '01_reversed': `${path}/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01_Reversed.webm`,
            },
            portal: {
                generic: {
                    '01': {
                        center: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Center_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Center_Loop.webm`,
                        },
                        side: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Side_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Side_Loop.webm`,
                        },
                    },
                },
                token: {
                    enter: {
                        '01': `${path}/Texture_Mask/Tile_Base/Portal/Token/Enter/01/Tile_Base_Portal_Token_Enter_01.webm`,
                    },
                },
            },            
            shatter: {
                center: {
                    '01': `${path}/Texture_Mask/Tile_Base/Shatter/Tile_Base_Shatter_Center_01.webm`,
                },
                side: {
                    '01': `${path}/Texture_Mask/Tile_Base/Shatter/Tile_Base_Shatter_Side_01.webm`,
                },
            },
            smoke: {
                '01': `${path}/Texture_Mask/Tile_Base/Smoke/Tile_Base_Smoke_01.webm`,
            },
            tear: {
                '01': `${path}/Texture_Mask/Tile_Base/Tear/Tile_Base_Tear_01.webm`,
            },
        },        
    };
    //--------------------
    //TRAIL
    //--------------------
    database.trail = {
        token: {
            generic: {
                _markers: {
                    loop: { start: 250, end: 750 }
                },
                '01': {
                    green: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Green.webm`,
                },
            },
            swimming: {
                '01': {
                    white: `${path}/Trail/Token/Swimming/Trail_Token_Swimming_01_White.webm`,
                },
            },            
        },
    };
    //--------------------
    //TWILIGHT
    //--------------------
    database.twilight = {
        circle: {
            shower: {
                '01': {
                    blue: {
                        radius_05ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_05ft.webm`,
                        radius_10ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_10ft.webm`,
                        radius_20ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_20ft.webm`,
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                blue: {
                    '05ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_05ft.webm`,
                    '15ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_15ft.webm`,
                    '30ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_30ft.webm`,
                    '60ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_60ft.webm`,
                    '90ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_90ft.webm`,
                },
            },    
        },
    };    
    //--------------------
    //UI    
    //--------------------
    database.ui = {
        ability_check: {
            d20: {
                '01': {
                    roll: {
                        _markers: {
                            loop: { start: 1000, end: 1500 }    
                        },                          
                        default: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_White.webm`,
                        },
                        fail: {
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fail_Red.webm`,
                        },
                        pass: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Pass_Green.webm`,
                        },
                    },
                    static: {
                        default: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_White.webm`,
                        },
                        fail: {
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fail_Red.webm`,
                        },
                        pass: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Pass_Green.webm`,
                        },
                    },                    
                },
            },
        },
        title_bar: {
            filigree: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 1500 }
                    },
                    yellow: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Yellow.webm`,
                },
            },
        },        
    };    
    //--------------------
    //VELOCITY 
    //--------------------
    database.velocity = {
        '01': {
            white: `${path}/Velocity/Velocity_01_White.webm`,
        },
    };
    //--------------------
    //VOID
    //--------------------
    database.void = {
        '01': {
            purple: `${path}/Void/01/Void_01_Purple.webm`,
        },
        circle: {
            '01': {
                purple: `${path}/Void/Circle/01/Void_Circle_01_Purple.webm`,
            },
            '02': {
                _markers: {
                    loop: { start: 1000, end: 4000 },
                },
                purple: `${path}/Void/Circle/02/Void_Circle_02_Purple.webm`,
            },
            '03': {              
                purple: `${path}/Void/Circle/03/Void_Circle_03_Purple.webm`,
            },
        },
        ranged: {
            '01': {
                _template: 'ranged_02',
                purple: {
                        '05ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_05ft.webm`,
                        '15ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_15ft.webm`,
                        '30ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_30ft.webm`,
                        '60ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_60ft.webm`,
                        '90ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_90ft.webm`,
                },
            },
            '02': {
                _template: 'ranged_02',
                _markers: {
                    loop: { start: 1000, end: 1750 },
                },    
                purple: {
                    '05ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_05ft.webm`,
                    '15ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_15ft.webm`,
                    '30ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_30ft.webm`,
                    '60ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_60ft.webm`,
                    '90ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_90ft.webm`,
                },
            },
        },
        token: {
            '01': {
                purple: {
                    single: `${path}/Void/Token/01/Void_Token_01_Purple_Single.webm`,
                    few: `${path}/Void/Token/01/Void_Token_01_Purple_Few.webm`,
                },
            },
        },
    };   
    //--------------------
    //WEB
    //--------------------
    database.web = {
        circle: {
            '01': {
                _markers: {
                    loop: { start: 1750, end: 1750 },
                    forcedEnd: 1750,                       
                },                  
                physical: {
                    white: {
                        'radius_10ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_30ft.webm`
                    },
                },
            },
        },
        cone: {
            thin: {
                _template: 'cone',
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,                       
                },  
                physical: {
                    white: {
                        '15ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_90ft.webm`,
                    },
                },
            },
            wide: {
                _template: 'cone',
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,
                },
                physical: {
                    white: {
                        '15ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_90ft.webm`,
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                white: {
                    '05ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_05ft.webm`,
                    '15ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_15ft.webm`,
                    '30ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_30ft.webm`,
                    '60ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_60ft.webm`,
                    '90ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_90ft.webm`,
                },
            },
        },
        rectangle: {
            '01': {
                _markers: {
                    loop: { start: 1750, end: 1750 },
                    forcedEnd: 1750,                       
                },    
                physical: {
                    white: {
                        '05x05ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_20x20ft.webm`,
                    },
                },
            },
        },
        token: {
            '01': {
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,
                },                
                physical: {
                    white: `${path}/Web/Token/01/Physical/Web_Token_01_Physical_White.webm`,
                },
            },
        },
    };     
    //--------------------
    //WINGS
    //--------------------
    database.wings = {
        bird: {
            '01': `${path}/Wings/Wings_Bird_01.webm`,
        },
        one_wing: {
            bird: {
                '01': `${path}/Wings/One_Wing/Wings_OneWing_Bird_01.webm`,
            },
        },
    };
    //--------------------
    //WOUNDS
    //--------------------
    database.wounds = {
        cut: {
            _markers: {
                loop: { start: 2000, end: 2500 }    
            },
            '01': `${path}/Wounds/Cut/Cut_01.webm`,
        },
        token_mask: {
            shatter: {
                center: {
                    '01': {
                        white: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_White.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_White_NoBase.webm`,
                        },
                    },
                },
                side: {
                    '01': {
                        white: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_White.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_White_NoBase.webm`,
                        },
                    },
                },
            },
            tear: {
                '01': {
                    red: {
                        full: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Red.webm`,
                        no_base: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Red_NoBase.webm`,
                    },
                },
            },
        },        
    };
}