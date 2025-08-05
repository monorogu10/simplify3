const modelInput = document.getElementById('model');
const fileTableBody = document.querySelector('#fileTable tbody');

// Tambahkan di sini untuk caching elemen DOM
const addonForm = document.getElementById('addonForm');
const langOutputEl = document.getElementById('langOutput');
const terrainOutputEl = document.getElementById('terrainOutput');
const notesInput = document.getElementById('notes');
const copyLangButton = document.getElementById('copyLangButton');
const copyTerrainButton = document.getElementById('copyTerrainButton');

let modelTexturePairs = [];
let terrainTextureOutput; // Deklarasikan di sini

function downloadNotes(filename, text) {
    const blob = new Blob([text], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}


// Template config untuk berbagai tipe blok (basic, push_0, dll.)
const templateConfig = {
    basic: (data) => ({
        format_version: "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                traits: {
                    "minecraft:placement_direction": {
                        enabled_states: ["minecraft:cardinal_direction"]
                    }
                }
            },
            permutations: [
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'north'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 180, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'south'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 0, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'east'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 90, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'west'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, -90, 0]
                        }
                    }
                }
            ],
            components: {
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10)
            }
        }
    }),
    push_0: (data) => ({
        format_version: "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                traits: {
                    "minecraft:placement_direction": {
                        enabled_states: ["minecraft:cardinal_direction"]
                    }
                },
                states: {
                    "md:inout": [0, 1]
                }
            },
            permutations: [
                {
                    condition: "q.block_state('md:inout') == 0",
                    components: {
                        "minecraft:geometry": {
                            identifier: `geometry.${data.geometry}`,
                            bone_visibility: {
                                main: true,
                                in: false
                            }
                        },
                        "minecraft:collision_box": data.collisionBox,
                        "minecraft:selection_box": data.selectionBox
                    }
                },
                {
                    condition: "q.block_state('md:inout') == 1",
                    components: {
                        "minecraft:geometry": {
                            identifier: `geometry.${data.geometry}`,
                            bone_visibility: {
                                main: false,
                                in: true
                            }
                        },
                        "minecraft:collision_box": {
                            origin: [-8, 0, -8],
                            size: [0, 0, 0]
                        },
                        "minecraft:selection_box": {
                            origin: [-8, 0, 5],
                            size: [16, 16, 3]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'north'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 180, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'south'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 0, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'east'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, 90, 0]
                        }
                    }
                },
                {
                    condition: "q.block_state('minecraft:cardinal_direction') == 'west'",
                    components: {
                        "minecraft:transformation": {
                            rotation: [0, -90, 0]
                        }
                    }
                }
            ],
            components: {
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:push_0"]
            }
        }
    }),
    push_1: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:inout": [
                        0,
                        1,
                        2,
                        3
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('md:inout') == 0",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": true,
                                "in": false,
                                "in2": false
                            }
                        },
                        "minecraft:collision_box": data.collisionBox,
                        "minecraft:selection_box": data.selectionBox
                    }
                },
                {
                    "condition": "q.block_state('md:inout') == 1",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "in": true,
                                "in2": false
                            }
                        },
                        "minecraft:collision_box": {
                            "origin": [
                                -8,
                                0,
                                -8
                            ],
                            "size": [
                                0,
                                0,
                                0
                            ]
                        },
                        "minecraft:selection_box": {
                            "origin": [
                                -8,
                                0,
                                5
                            ],
                            "size": [
                                16,
                                16,
                                3
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('md:inout') == 2",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "in": false,
                                "in2": true
                            }
                        },
                        "minecraft:collision_box": {
                            "origin": [
                                -8,
                                0,
                                -8
                            ],
                            "size": [
                                0,
                                0,
                                0
                            ]
                        },
                        "minecraft:selection_box": {
                            "origin": [
                                -8,
                                0,
                                5
                            ],
                            "size": [
                                16,
                                16,
                                3
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('md:inout') == 3",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "in": true,
                                "in2": true
                            }
                        },
                        "minecraft:collision_box": {
                            "origin": [
                                -8,
                                0,
                                -8
                            ],
                            "size": [
                                0,
                                0,
                                0
                            ]
                        },
                        "minecraft:selection_box": {
                            "origin": [
                                -8,
                                0,
                                5
                            ],
                            "size": [
                                16,
                                16,
                                3
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                }
            ],
            components: {
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:push_1"]
            }
        }
    }),
    vertical_connected: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:top": [
                        0,
                        1
                    ],
                    "md:bottom": [
                        0,
                        1
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "(!q.block_state('md:bottom') && q.block_state('md:top'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "bottom": true,
                                "middle": false,
                                "top": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('md:bottom') && !q.block_state('md:top'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "bottom": false,
                                "middle": false,
                                "top": true
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('md:bottom') && q.block_state('md:top'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "bottom": false,
                                "middle": true,
                                "top": false
                            }
                        }
                    }
                }

            ],
            components: {
                [`tag:${data.textureName}_${data.identifier}`]: {},
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:vertical_connected", "md:vertical_destroy"]
            }
        }
    }),
    vertical_connected_full: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:north_neighbor": [
                        0,
                        1
                    ],
                    "md:east_neighbor": [
                        0,
                        1
                    ],
                    "md:south_neighbor": [
                        0,
                        1
                    ],
                    "md:west_neighbor": [
                        0,
                        1
                    ],
                    "md:top": [
                        0,
                        1
                    ],
                    "md:bottom": [
                        0,
                        1
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' || q.block_state('minecraft:cardinal_direction') == 'south') && (!q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor'))) || ((q.block_state('minecraft:cardinal_direction') == 'west' || q.block_state('minecraft:cardinal_direction') == 'east') && (!q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": true,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": true,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' || q.block_state('minecraft:cardinal_direction') == 'south') && (q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' || q.block_state('minecraft:cardinal_direction') == 'east') && (q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": true,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": true,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:top') && !q.block_state('md:bottom')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": true,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:top') && q.block_state('md:bottom')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": true,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'south' && !q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:top') && q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'east' && !q.block_state('md:top') && q.block_state('md:bottom')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": true,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor') && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor') && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:top') && !q.block_state('md:bottom')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor') && q.block_state('md:top') && !q.block_state('md:bottom')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": true,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:top') || q.block_state('minecraft:cardinal_direction') == 'south') && (q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) && q.block_state('md:top') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:top') || q.block_state('minecraft:cardinal_direction') == 'east') && (q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:top'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": true,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) && q.block_state('md:top') || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) && q.block_state('md:top') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) && q.block_state('md:top') || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:top'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": true,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor') && q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": true,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:top') && q.block_state('md:bottom') || q.block_state('minecraft:cardinal_direction') == 'south') && (q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:top') && q.block_state('md:bottom') || q.block_state('minecraft:cardinal_direction') == 'east') && (q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": true,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) && q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": true,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor') && !q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": true,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:top') && q.block_state('md:bottom') || q.block_state('minecraft:cardinal_direction') == 'south') && (q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:top') && q.block_state('md:bottom') || q.block_state('minecraft:cardinal_direction') == 'east') && (q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor') && !q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": true,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) && !q.block_state('md:top') && q.block_state('md:bottom') || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor') && !q.block_state('md:top') && q.block_state('md:bottom'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "y_bottom": false,
                                "y_middle": false,
                                "y_top": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": true
                            }
                        }
                    }
                }
            ],
            components: {
                [`tag:${data.textureName}_${data.identifier}`]: {},
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:vertical_full_connected", "md:vertical_full_destroy"]
            }
        }
    }),
    horizontal_connected: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:north_neighbor": [
                        0,
                        1
                    ],
                    "md:east_neighbor": [
                        0,
                        1
                    ],
                    "md:south_neighbor": [
                        0,
                        1
                    ],
                    "md:west_neighbor": [
                        0,
                        1
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' && query.block_state('md:east_neighbor') && !query.block_state('md:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'south' && query.block_state('md:west_neighbor') && !query.block_state('md:east_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' && query.block_state('md:north_neighbor') && !query.block_state('md:south_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'east' && query.block_state('md:south_neighbor') && !query.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "left": true,
                                "middle": false,
                                "right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' || query.block_state('minecraft:cardinal_direction') == 'south') && (query.block_state('md:east_neighbor') && query.block_state('md:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' || query.block_state('minecraft:cardinal_direction') == 'east') && (query.block_state('md:north_neighbor') && query.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "left": false,
                                "middle": true,
                                "right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' && query.block_state('md:west_neighbor') && !query.block_state('md:east_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'south' && query.block_state('md:east_neighbor') && !query.block_state('md:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' && query.block_state('md:south_neighbor') && !query.block_state('md:north_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'east' && query.block_state('md:north_neighbor') && !query.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "left": false,
                                "middle": false,
                                "right": true
                            }
                        }
                    }
                }
            ],
            components: {
                [`tag:${data.textureName}_${data.identifier}`]: {},
                "minecraft:geometry": {
                    "identifier": `geometry.${data.geometry}`,
                    "bone_visibility": {
                        "main": true,
                        "left": false,
                        "middle": false,
                        "right": false
                    }
                },
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:horizontal_connected", "md:horizontal_destroy"]
            }
        }
    }),
    horizontal_connected_full: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:north_neighbor": [
                        0,
                        1
                    ],
                    "md:east_neighbor": [
                        0,
                        1
                    ],
                    "md:south_neighbor": [
                        0,
                        1
                    ],
                    "md:west_neighbor": [
                        0,
                        1
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "((q.block_state('minecraft:cardinal_direction') == 'north' || q.block_state('minecraft:cardinal_direction') == 'south') && (!q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor'))) || ((q.block_state('minecraft:cardinal_direction') == 'west' || q.block_state('minecraft:cardinal_direction') == 'east') && (!q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": true,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": true,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' || q.block_state('minecraft:cardinal_direction') == 'south') && (q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' || q.block_state('minecraft:cardinal_direction') == 'east') && (q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": true,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": true,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && !q.block_state('md:south_neighbor') && q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:west_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && !q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": true,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": true,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && !q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && !q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && !q.block_state('md:west_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": true,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": true,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": true,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && !q.block_state('md:east_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && !q.block_state('md:west_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && !q.block_state('md:north_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": true,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && !q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && !q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": true,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": true,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && q.block_state('md:north_neighbor') && !q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && q.block_state('md:south_neighbor') && !q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && q.block_state('md:west_neighbor') && !q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && q.block_state('md:east_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": true,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && !q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && !q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && !q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && !q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && !q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && !q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": true,
                                "top_middle": false,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && !q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && !q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": true,
                                "top_right": false
                            }
                        }
                    }
                },
                {
                    "condition": "(q.block_state('minecraft:cardinal_direction') == 'north' && !q.block_state('md:north_neighbor') && !q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'south' && !q.block_state('md:south_neighbor') && !q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'west' && !q.block_state('md:west_neighbor') && !q.block_state('md:north_neighbor') && q.block_state('md:east_neighbor') && q.block_state('md:south_neighbor')) || (q.block_state('minecraft:cardinal_direction') == 'east' && !q.block_state('md:east_neighbor') && !q.block_state('md:south_neighbor') && q.block_state('md:west_neighbor') && q.block_state('md:north_neighbor'))",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "main": false,
                                "x_left": false,
                                "x_middle": false,
                                "x_right": false,
                                "z_left": false,
                                "z_middle": false,
                                "z_right": false,
                                "bottom_left": false,
                                "bottom_middle": false,
                                "bottom_right": false,
                                "middle_left": false,
                                "center": false,
                                "middle_right": false,
                                "top_left": false,
                                "top_middle": false,
                                "top_right": true
                            }
                        }
                    }
                }
            ],
            components: {
                [`tag:${data.textureName}_${data.identifier}`]: {},
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:horizontal_full_connected", "md:horizontal_full_destroy"]
            }
        }
    }),
    interactive: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:on": [
                        false,
                        true
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "!q.block_state('md:on')",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "1": true,
                                "2": false
                            }
                        }
                    }
                },
                {
                    "condition": "q.block_state('md:on')",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "1": false,
                                "2": true
                            }
                        }
                    }
                }
            ],
            components: {
                [`tag:${data.textureName}_${data.identifier}`]: {},
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:interactive_0"]
            }
        }
    }),
    rotate: (data) => ({
        "format_version": "1.21.20",
        "minecraft:block": {
            description: {
                identifier: `${data.identifier}:${data.textureName}_${data.identifier}`,
                menu_category: {
                    category: `${data.category}`,
                    group: `itemGroup.name.${data.group}`
                },
                "traits": {
                    "minecraft:placement_direction": {
                        "enabled_states": [
                            "minecraft:cardinal_direction"
                        ]
                    }
                },
                "states": {
                    "md:rotate": [
                        0,
                        1,
                        2
                    ]
                }
            },
            "permutations": [
                {
                    "condition": "q.block_state('md:rotate') == 0",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "1": true,
                                "2": false,
                                "3": false
                            }
                        }
                    }
                },
                {
                    "condition": "q.block_state('md:rotate') == 1",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "1": true,
                                "2": true,
                                "3": false
                            }
                        }
                    }
                },
                {
                    "condition": "q.block_state('md:rotate') == 2",
                    "components": {
                        "minecraft:geometry": {
                            "identifier": `geometry.${data.geometry}`,
                            "bone_visibility": {
                                "1": true,
                                "2": true,
                                "3": true
                            }
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'north'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                180,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'south'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                0,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'east'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                90,
                                0
                            ]
                        }
                    }
                },
                {
                    "condition": "q.block_state('minecraft:cardinal_direction') == 'west'",
                    "components": {
                        "minecraft:transformation": {
                            "rotation": [
                                0,
                                -90,
                                0
                            ]
                        }
                    }
                }
            ],
            components: {
                "minecraft:geometry": `geometry.${data.geometry}`,
                "minecraft:material_instances": {
                    "*": {
                        texture: `${data.textureName}`,
                        render_method: `${data.renderMethod}`
                    }
                },
                "minecraft:collision_box": data.collisionBox,
                "minecraft:selection_box": data.selectionBox,
                "minecraft:light_dampening": 0,
                "minecraft:light_emission": parseInt(data.lightEmission, 10),
                "minecraft:custom_components": ["md:rotate"]
            }
        }
    })
};

// Fungsi untuk mengekstrak data dari catatan
function extractDataFromNotes(notes) {
    const regex = /^[0-9]+\. ([\w ]+) - ([\w, ]+) - ([\w ]+) - ([\w ]+) - ([\w\[\],: -]+) - (a|o) - ([0-9]+)(?: - ([\w_]+))?$/gm;
    const dataMatches = [];
    let match;

    while ((match = regex.exec(notes)) !== null) {
        // Definisikan ukuran collision dan selection box berdasarkan sizeInfo dari notes
        let collisionAndSelection;
        const sizeInfo = match[5].trim();

        if (sizeInfo.includes('custom')) {
            const customSizes = sizeInfo.match(/custom:\[([^\]]+)\] \[([^\]]+)\]/);
            if (customSizes) {
                const origin = customSizes[1].split(',').map(Number);
                const size = customSizes[2].split(',').map(Number);
                collisionAndSelection = {
                    collision_box: {
                        origin: origin,
                        size: size
                    },
                    selection_box: {
                        origin: origin,
                        size: size
                    }
                };
            } else {
                alert("Format custom size salah. Harus 'custom:[x,y,z] [x,y,z]'");
                return;
            }
        } else if (sizeInfo === 'food') {
            collisionAndSelection = {
                collision_box: {
                    origin: [-8, 0, -8],
                    size: [0, 0, 0]
                },
                selection_box: {
                    origin: [-8, 0, -8],
                    size: [16, 7, 16]
                }
            };
        } else {
            // Default untuk ukuran normal
            collisionAndSelection = {
                collision_box: {
                    origin: [-8, 0, -8],
                    size: [16, 16, 16]
                },
                selection_box: {
                    origin: [-8, 0, -8],
                    size: [16, 16, 16]
                }
            };
        }

        // Validasi jika semua bagian match ada
        if (match[1] && match[2] && match[3] && match[4] && match[6] && match[7]) {
            dataMatches.push({
                geometry: match[1],
                textureNames: match[2].split(',').map(name => name.trim()),
                group: match[3].trim(),
                category: match[4],
                collisionBox: collisionAndSelection.collision_box,
                selectionBox: collisionAndSelection.selection_box,
                renderMethod: match[6] === 'a' ? 'alpha_test' : 'opaque',
                lightEmission: parseInt(match[7], 10),
                blockType: match[8] || "basic"
            });
        }
    }
    return dataMatches;
}

// Fungsi untuk mengekstrak data dari catatan
function extractDataFromNotes(notes) {
    const regex = /^[0-9]+\. ([\w ]+) - ([\w, ]+) - ([\w ]+) - ([\w ]+) - ([\w\[\],: -]+) - (a|o) - ([0-9]+)(?: - ([\w_]+))?$/gm;
    const dataMatches = [];
    let match;

    while ((match = regex.exec(notes)) !== null) {
        // Definisikan ukuran collision dan selection box berdasarkan sizeInfo dari notes
        let collisionAndSelection;
        const sizeInfo = match[5].trim();

        // Memproses ukuran custom, food, atau default
        if (sizeInfo.includes('custom')) {
            const customSizes = sizeInfo.match(/custom:\[([^\]]+)\] \[([^\]]+)\]/);
            if (customSizes) {
                const origin = customSizes[1].split(',').map(Number);
                const size = customSizes[2].split(',').map(Number);
                collisionAndSelection = {
                    collision_box: {
                        origin: origin,
                        size: size
                    },
                    selection_box: {
                        origin: origin,
                        size: size
                    }
                };
            } else {
                alert("Format custom size salah. Harus 'custom:[x,y,z] [x,y,z]'");
                return;
            }
        } else if (sizeInfo === 'food') {
            collisionAndSelection = {
                collision_box: {
                    origin: [-8, 0, -8],
                    size: [0, 0, 0]
                },
                selection_box: {
                    origin: [-8, 0, -8],
                    size: [16, 7, 16]
                }
            };
        } else {
            // Default ukuran normal
            collisionAndSelection = {
                collision_box: {
                    origin: [-8, 0, -8],
                    size: [16, 16, 16]
                },
                selection_box: {
                    origin: [-8, 0, -8],
                    size: [16, 16, 16]
                }
            };
        }

        // Validasi jika semua bagian match ada
        if (match[1] && match[2] && match[3] && match[4] && match[6] && match[7]) {
            dataMatches.push({
                geometry: match[1],
                textureNames: match[2].split(',').map(name => name.trim()),
                group: match[3].trim(),
                category: match[4],
                collisionBox: collisionAndSelection.collision_box,
                selectionBox: collisionAndSelection.selection_box,
                renderMethod: match[6] === 'a' ? 'alpha_test' : 'opaque',
                lightEmission: parseInt(match[7], 10),
                blockType: match[8] || "basic"
            });
        }
    }

    return dataMatches;
}

function generateBlockJSON(templateFunc, data) {
    // Jalankan template function dengan data untuk menghasilkan JSON
    let jsonObject = templateFunc(data);

    // Periksa apakah md:inout ada dalam blok permutations
    const hasMdInout = jsonObject['minecraft:block'].permutations.some(p => p.condition.includes('md:inout'));

    // Tangani logika khusus untuk md:inout == 0
    jsonObject['minecraft:block'].permutations.forEach((permutation) => {
        if (permutation.condition && permutation.condition.includes("md:inout") && permutation.condition.includes("== 0")) {
            permutation.components["minecraft:collision_box"] = data.collisionBox;
            permutation.components["minecraft:selection_box"] = data.selectionBox;
        }
    });

    // Tangani kasus basic atau blok tanpa md:inout
    if (!hasMdInout) {
        jsonObject['minecraft:block'].components["minecraft:collision_box"] = data.collisionBox;
        jsonObject['minecraft:block'].components["minecraft:selection_box"] = data.selectionBox;
    }

    // Pastikan light emission adalah angka
    jsonObject['minecraft:block'].components["minecraft:light_emission"] = parseInt(data.lightEmission, 10);

    return jsonObject;
}

document.getElementById('addonForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const notes = document.getElementById('notes').value.trim();

    // Fungsi untuk kapitalisasi kata
    function capitalizeWords(str) {
        return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    // Periksa apakah identifier ada
    const identifierMatch = notes.match(/id=([^\n]+)/);
    if (!identifierMatch || identifierMatch.length < 2) {
        alert("Identifier tidak ditemukan dalam catatan.");
        return;
    }
    const identifier = identifierMatch[1];

    if (notes === "") {
        alert("Pastikan semua catatan sudah terisi.");
        return;
    }

    let langOutput = ''; // Untuk menyimpan hasil en_US.lang
    const zip = new JSZip(); // Siapkan ZIP jika ada lebih dari 1 file

    // Panggil fungsi extractDataFromNotes
    const dataMatches = extractDataFromNotes(notes);

    if (!dataMatches.length) {
        alert("Tidak ada data yang cocok dengan format.");
        return;
    }

    // Template dasar terrain texture JSON
    let terrainTextureJSON = {
        "num_mip_levels": 1,
        "padding": 0,
        "resource_pack_name": "[isi sendiri]",
        "texture_name": "atlas.terrain",
        "texture_data": {}
    };

    // Loop melalui setiap match yang ditemukan
    dataMatches.forEach(match => {
        match.textureNames.forEach(function (textureName) {
            const data = {
                identifier: identifier,
                textureName: textureName,
                geometry: match.geometry,
                renderMethod: match.renderMethod,
                collisionBox: match.collisionBox,
                selectionBox: match.selectionBox,
                lightEmission: match.lightEmission,
                category: match.category,
                group: match.group // Jangan kapitalisasi di sini, simpan apa adanya untuk JSON
            };

            // Pilih template berdasarkan blockType
            const template = templateConfig[match.blockType] || templateConfig["basic"];
            const blockJSON = generateBlockJSON(template, data);

            console.log('Generated JSON for texture:', textureName, blockJSON);
            const jsonString = JSON.stringify(blockJSON, null, 2);
            zip.file(`${textureName}.json`, jsonString);

            // Modifikasi group untuk kapitalisasi dan penggantian "_" menjadi " " untuk .lang
            const capitalizedGroup = capitalizeWords(match.group.replace(/_/g, ' ')); // Hanya untuk .lang

            // Buat format en_US.lang dan tambahkan ke langOutput
            const langEntry = `tile.${identifier}:${textureName}_${identifier}.name=${capitalizeWords(textureName.replace(/_/g, ' '))} - ${capitalizedGroup} (${identifier})`;
            langOutput += langEntry + '<br>';


            // Tambahkan texture ke terrain_texture.json
            terrainTextureJSON.texture_data[textureName] = {
                "textures": `textures/blocks/${textureName}`
            };
        });
    });

    // Tampilkan hasil en_US.lang di bawah tombol submit
    langOutputEl.innerHTML = langOutput;

    // Tampilkan hasil terrain_texture.json
    terrainTextureOutput = JSON.stringify(terrainTextureJSON, null, 2);
    terrainOutputEl.innerHTML = `<pre>${terrainTextureOutput}</pre>`;

    // Sebelum generate ZIP
    zip.file(`${identifier}_notes.txt`, notes);

    // Generate ZIP file dan unduh
    zip.generateAsync({ type: 'blob' }).then(function (blob) {
        console.log('Generated ZIP blob:', blob);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${identifier}_blocks.zip`;
        link.click();

        // Tidak perlu memanggil downloadNotes jika catatan sudah ada dalam ZIP
        // downloadNotes(`${identifier}_notes.txt`, notes);
    });
});


// Fungsi untuk menyalin teks
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Copied to clipboard');
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    } else {
        const tempInput = document.createElement('textarea');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        alert('Copied to clipboard');
    }
}

// Event delegation untuk tombol copy
document.addEventListener('click', function (event) {
    if (event.target.id === 'copyLangButton') {
        const langText = langOutputEl.innerText.replace(/<br>/g, '\n');
        copyToClipboard(langText);
        alert('Lang text copied to clipboard');
    }

    if (event.target.id === 'copyTerrainButton') {
        const terrainText = terrainOutputEl.innerText;
        copyToClipboard(terrainText);
        alert('Terrain texture JSON copied to clipboard');
    }
});
