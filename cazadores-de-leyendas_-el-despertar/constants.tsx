
import { GameLevel, Monster, Weapon } from './types';

export const LEVEL_ROLES: Record<GameLevel, string> = {
  [GameLevel.LEVEL_1]: 'Explorador Novato',
  [GameLevel.LEVEL_2]: 'Rastreador de Sombras',
  [GameLevel.LEVEL_3]: 'Guardián de Reliquias',
  [GameLevel.LEVEL_4]: 'Maestro de Mitos'
};

export const LEVEL_REGIONS: Record<GameLevel, string> = {
  [GameLevel.LEVEL_1]: 'México',
  [GameLevel.LEVEL_2]: 'Centroamérica',
  [GameLevel.LEVEL_3]: 'Sudamérica',
  [GameLevel.LEVEL_4]: 'España'
};

export const WEAPONS: Weapon[] = [
  {
    id: 'daga_plata',
    name: 'Daga de Plata Sagrada',
    relicCost: 1,
    damage: 5,
    description: 'Una hoja ligera pero letal contra espectros.',
    image: 'https://images.unsplash.com/photo-1594145070243-7053e1e2d46e?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'arco_fuego',
    name: 'Arco de Fuego Eterno',
    relicCost: 2,
    damage: 10,
    description: 'Flechas imbuidas con el calor del sol maya.',
    image: 'https://images.unsplash.com/photo-1511072710100-9831a319f6a7?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'hacha_trueno',
    name: 'Hacha de Trueno Andino',
    relicCost: 3,
    damage: 15,
    description: 'Capaz de partir la armadura más resistente.',
    image: 'https://images.unsplash.com/photo-1615147342761-9238e15d8b96?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'espada_luz',
    name: 'Espada de Luz Astral',
    relicCost: 4,
    damage: 20,
    description: 'El arma definitiva de los antiguos reyes.',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=200&h=200&q=80'
  }
];

export const MONSTERS: Record<GameLevel, Monster[]> = {
  [GameLevel.LEVEL_1]: [
    {
      id: 'llorona',
      name: 'La Llorona',
      region: 'México',
      image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'En los tiempos de la colonia, vivía una mujer muy hermosa en la Ciudad de México. Ella tiene tres hijos pequeños. Un día, ocurre algo muy triste en el río. Ahora, las personas dicen que ella camina por las calles durante la noche. Lleva un vestido blanco y largo. Ella busca a sus hijos desesperadamente. Su grito es muy famoso y da mucho miedo a los niños que no duermen. Ella grita: "¡Ay, mis hijos!". Muchos dicen que su espíritu no puede descansar en paz porque está muy arrepentida.',
      readingQuestion: { text: '¿Por qué la mujer no puede descansar?', options: ['Porque tiene frío', 'Porque está arrepentida', 'Porque busca oro', 'Porque tiene hambre'], correctIndex: 1 },
      grammarQuestion: { text: 'Completa: La mujer _____ (estar) en el río.', options: ['es', 'está', 'son', 'estamos'], correctIndex: 1 },
      relicName: 'Lágrima de Cristal'
    },
    {
      id: 'cucuy',
      name: 'El Cucuy',
      region: 'México',
      image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El Cucuy es un monstruo muy antiguo que vive en las sombras de las casas mexicanas. Él no tiene una forma física clara, es como una mancha de oscuridad. A diferencia de otros monstruos, el Cucuy solo aparece cuando los niños son malos con sus padres. Él se esconde debajo de la cama o dentro del armario oscuro. Por la noche, el Cucuy escucha los pasos de los niños. Si un niño no quiere dormir, el Cucuy sale de las sombras. Es pequeño pero sus garras son muy largas y afiladas.',
      readingQuestion: { text: '¿Cuándo aparece el Cucuy?', options: ['Cuando sale el sol', 'Cuando los niños son malos', 'En el parque', 'Durante el almuerzo'], correctIndex: 1 },
      grammarQuestion: { text: '¿Cuál es el plural de "el armario"?', options: ['el armarios', 'la armarios', 'los armario', 'los armarios'], correctIndex: 3 },
      relicName: 'Garra de Sombras'
    },
    {
      id: 'chupacabras',
      name: 'El Chupacabras',
      region: 'México',
      image: 'https://images.unsplash.com/photo-1555505012-30279862803b?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'En los campos de México, los granjeros tienen mucho miedo de una bestia extraña. Esta bestia se llama el Chupacabras. Tiene ojos rojos que brillan intensamente en la oscuridad total. No es un lobo y no es un perro; es algo diferente con espinas en su espalda. Ataca a los animales de la granja durante la madrugada. Los granjeros encuentran a sus cabras sin sangre por la mañana. Nadie sabe de dónde viene este monstruo, pero todos cierran sus puertas muy temprano para proteger a sus familias y animales.',
      readingQuestion: { text: '¿Qué encuentran los granjeros por la mañana?', options: ['Cabras muertas', 'Mucho oro', 'Flores nuevas', 'Un perro'], correctIndex: 0 },
      grammarQuestion: { text: 'El Chupacabras _____ (correr) muy rápido.', options: ['corro', 'corres', 'corre', 'corremos'], correctIndex: 2 },
      relicName: 'Colmillo de Ébano'
    },
    {
      id: 'nahual',
      name: 'El Nahual',
      region: 'México',
      image: 'https://images.unsplash.com/photo-1563290328-973059639556?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El Nahual es un ser humano con poderes mágicos muy especiales. Según las leyendas, es un brujo que puede transformarse en un animal grande por la noche. Generalmente, elige ser un jaguar o un perro negro para viajar largas distancias. Para transformarse, el brujo debe realizar un ritual secreto en el bosque profundo. Mucha gente cree que los Nahuales protegen la naturaleza, pero sellers piensan que son peligrosos. Si ves a un animal con ojos humanos, posiblemente es un Nahual observando tus movimientos desde la maleza.',
      readingQuestion: { text: '¿Qué animal elige ser el Nahual generalmente?', options: ['Pájaro', 'Pez', 'Jaguar', 'Conejo'], correctIndex: 2 },
      grammarQuestion: { text: 'Yo _____ (querer) ver al Nahual.', options: ['quiero', 'quieres', 'quiere', 'queremos'], correctIndex: 0 },
      relicName: 'Tótem de Jaguar'
    }
  ],
  [GameLevel.LEVEL_2]: [
    {
      id: 'cadejo_negro',
      name: 'Cadejo Negro',
      region: 'Centroamérica',
      image: 'https://images.unsplash.com/photo-1541336318489-08365860d5b1?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'Cuenta la leyenda centroamericana que cuando la noche cae sobre los caminos solitarios, aparecen dos seres caninos de naturaleza opuesta. El Cadejo Negro es una criatura de pelaje denso y oscuro, con ojos rojos que parecen brasas ardientes. A diferencia de su contraparte blanca que protege, el Cadejo Negro busca a los viajeros que han bebido demasiado para perderlos en el bosque. Sus patas no hacen ruido al caminar, lo que aumenta el terror de quienes sienten su presencia. Si un viajero escucha el sonido de unas uñas contra las piedras, significa que el Cadejo Negro está muy cerca, esperando el momento de atacar con sus colmillos sobrenaturales.',
      readingQuestion: { text: '¿A qué tipo de personas busca el Cadejo Negro?', options: ['A los niños', 'A los viajeros borrachos', 'A los granjeros', 'A las mujeres'], correctIndex: 1 },
      grammarQuestion: { text: 'Ayer, nosotros _____ (ver) una sombra.', options: ['vemos', 'vimos', 'visteis', 'vieron'], correctIndex: 1 },
      relicName: 'Collar de Obsidiana'
    },
    {
      id: 'siguanaba',
      name: 'La Siguanaba',
      region: 'Centroamérica',
      image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'La Siguanaba es un espectro que engaña a los hombres infieles en las noches de luna. Se presenta como una mujer de cuerpo escultural y cabello largo que oculta su rostro mientras se baña en los ríos o estanques. Cuando un hombre se acerca atraído por su belleza, ella comienza a alejarse lentamente hacia barrancos peligrosos. Una vez que la víctima está atrapada en un lugar sin salida, la Siguanaba se da la vuelta y muestra su verdadera apariencia: una cara de caballo con ojos saltones y piel podrida. El impacto de ver tal horror vuelve locos a los hombres, quienes terminan vagando por los caminos sin recordar quiénes son.',
      readingQuestion: { text: '¿Cuál es el efecto de ver la cara de la Siguanaba?', options: ['Hace reír', 'Vuelve loco al hombre', 'Da mucha suerte', 'Cura enfermedades'], correctIndex: 1 },
      grammarQuestion: { text: 'Ella _____ (engañar) a muchos hombres el año pasado.', options: ['engaña', 'engañó', 'engañaba', 'engañaron'], correctIndex: 1 },
      relicName: 'Espejo de Agua'
    },
    {
      id: 'cipitio',
      name: 'El Cipitío',
      region: 'Centroamérica',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'Hijo de la Siguanaba, el Cipitío es un espíritu condenado a la infancia eterna. Es un niño pequeño que usa un enorme sombrero de palma que casi cubre todo su cuerpo. Lo más extraño de este ser son sus pies, los cuales están colocados al revés. Por esta razón, cuando los cazadores intentan seguir sus huellas, terminan caminando en la dirección opuesta y perdiéndose irremediablemente. Aunque no es una criatura agresiva, le gusta tirar piedras pequeñas a las muchachas bonitas y comer cenizas de los fogones. Se dice que puede desaparecer en un instante, dejando solo una risa infantil que resuena entre los cafetales durante la tarde.',
      readingQuestion: { text: '¿Por qué los cazadores se pierden siguiendo al Cipitío?', options: ['Porque corre rápido', 'Porque sus pies están al revés', 'Porque usa magia', 'Porque hay mucha niebla'], correctIndex: 1 },
      grammarQuestion: { text: 'El niño siempre _____ (jugar) con cenizas.', options: ['juega', 'jugó', 'jugábamos', 'juguen'], correctIndex: 0 },
      relicName: 'Sombrero Eterno'
    },
    {
      id: 'carretilla_muerte',
      name: 'Carreta Chillona',
      region: 'Centroamérica',
      image: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'En los pueblos más antiguos de El Salvador y Nicaragua, se escucha a veces un sonido metálico y chirriante que atraviesa el silencio de la medianoche. Es la Carreta Chillona, un vehículo fantasmal que no es conducido por nadie vivo. Dicen que está construida con madera vieja y huesos de personas que murieron sin perdón. Sus ruedas no tienen llantas y el eje nunca ha sido aceitado, provocando un chillido insoportable que hiela la sangre. Los que han tenido la osadía de mirar por la ventana al escucharla, han visto esqueletos sentados sobre la carreta portando antorchas de fuego azul. Se cree que su paso anuncia que alguien del pueblo morirá pronto.',
      readingQuestion: { text: '¿Qué anuncia el paso de la Carreta Chillona?', options: ['Una boda', 'Una muerte próxima', 'El fin de la guerra', 'Una gran fiesta'], correctIndex: 1 },
      grammarQuestion: { text: 'Mientras la gente dormía, la carreta _____ (pasar).', options: ['pasa', 'pasó', 'pasaba', 'pasarán'], correctIndex: 2 },
      relicName: 'Eje de Bronce'
    }
  ],
  [GameLevel.LEVEL_3]: [
    {
      id: 'chullachaqui',
      name: 'El Chullachaqui',
      region: 'Sudamérica',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'En las profundidades de la Amazonía peruana habita un ser enigmático conocido como el Chullachaqui, cuyo nombre en quechua significa "pie desigual". Se le considera el guardián absoluto de la selva y de todos sus secretos. Posee la asombrosa habilidad de transformarse en cualquier persona, generalmente un familiar o amigo de quien se aventura en el bosque, para engañar a su víctima y conducirla hacia los lugares más densos e intransitables. El único detalle que el Chullachaqui no puede ocultar, sin importar su transformación, es que uno de sus pies es de humano y el otro tiene la forma de la pata de un animal, como un venado o un jaguar. Si un viajero astuto logra identificar esta anomalía, el espíritu se desvanece entre la vegetación, pero si no lo hace, corre el riesgo de quedar atrapado en la selva para siempre.',
      readingQuestion: { text: '¿Qué detalle delata la verdadera identidad del Chullachaqui?', options: ['Su voz extraña', 'Su pie desigual', 'Su olor a flores', 'Sus manos grandes'], correctIndex: 1 },
      grammarQuestion: { text: 'Espero que tú _____ (identificar) al espíritu pronto.', options: ['identificas', 'identificaste', 'identifiques', 'identificaras'], correctIndex: 2 },
      relicName: 'Semilla Ancestral'
    },
    {
      id: 'pishtaco',
      name: 'El Pishtaco',
      region: 'Sudamérica',
      image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El mito del Pishtaco ha aterrorizado a las comunidades andinas desde tiempos coloniales. Se describe como un hombre extranjero, de tez pálida, que recorre los caminos solitarios de la sierra durante la noche. Armado con un cuchillo curvo y extremadamente afilado, el Pishtaco ataca a los viajeros solitarios con el fin de extraerles la grasa corporal. Según la creencia popular, esta grasa es vendida para lubricar maquinaria industrial compleja o incluso para la fabricación de medicamentos costosos. Este mito refleja los miedos históricos de la población indígena hacia la explotación externa. Los campesinos evitan transitar por las quebradas cuando el sol se oculta, pues se dice que el Pishtaco es un maestro del sigilo y nunca deja rastro de sus crímenes.',
      readingQuestion: { text: '¿Qué representa históricamente el mito del Pishtaco?', options: ['La alegría de la cosecha', 'El miedo a la explotación externa', 'La belleza de los Andes', 'El valor de la medicina'], correctIndex: 1 },
      grammarQuestion: { text: 'Si el viajero _____ (ser) más precavido, no habría muerto.', options: ['es', 'fuese', 'era', 'ha sido'], correctIndex: 1 },
      relicName: 'Daga de Piedra'
    },
    {
      id: 'tunche',
      name: 'El Tunche',
      region: 'Sudamérica',
      image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El Tunche es un espíritu errante que vaga por la selva amazónica, castigando a aquellos que dañan la naturaleza o invaden territorios sagrados. No tiene una forma física fija, pues se manifiesta principalmente a través de un silbido penetrante y melancólico que parece provenir de todas partes a la vez. El silbido comienza de forma suave y se vuelve más intenso a medida que el Tunche se acerca a su presa. Aquellos que cometen el error de intentar imitar el silbido son perseguidos implacablemente por la criatura. Se dice que el Tunche absorbe la energía vital de sus víctimas, dejándolas en un estado de estupor permanente. Para los habitantes de la selva, el silencio repentino de los animales es la señal inequívoca de que el Tunche está acechando en la cercanía.',
      readingQuestion: { text: '¿Qué error cometen algunas personas al escuchar al Tunche?', options: ['Correr hacia el río', 'Gritar muy fuerte', 'Intentar imitar su silbido', 'Cerrar los ojos'], correctIndex: 2 },
      grammarQuestion: { text: 'Dudo que el espíritu nos _____ (dejar) en paz.', options: ['deja', 'deje', 'dejó', 'dejaba'], correctIndex: 1 },
      relicName: 'Silbato de Viento'
    },
    {
      id: 'yacumama',
      name: 'La Yacu-Mama',
      region: 'Sudamérica',
      image: 'https://images.unsplash.com/photo-1520114050309-88981f4a46a6?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'Considerada la madre de todas las aguas amazónicas, la Yacu-Mama es una serpiente gigantesca, de más de sesenta metros de longitud, que habita en las profundidades de los ríos más oscuros y remotos. Posee una cabeza descomunal y ojos que brillan como linternas bajo el agua. Según la tradición, antes de entrar en un nuevo tramo de un río desconocido, los pescadores deben pedir permiso a la Yacu-Mama golpeando el agua con sus remos. Se cree que la criatura tiene el poder de crear remolinos violentos para tragar embarcaciones enteras si se siente ofendida. A pesar de su ferocidad, es también una figura protectora que mantiene el equilibrio biológico de los ríos, castigando la sobrepesca y la contaminación de sus dominios acuáticos.',
      readingQuestion: { text: '¿Cómo deben los pescadores pedir permiso a la Yacu-Mama?', options: ['Cantando una canción', 'Golpeando el agua con remos', 'Lanzando comida al río', 'Bailando en la orilla'], correctIndex: 1 },
      grammarQuestion: { text: 'Cuando la serpiente _____ (salir) del agua, todos temblaron.', options: ['sale', 'salió', 'saliera', 'saldría'], correctIndex: 1 },
      relicName: 'Escama Azul'
    }
  ],
  [GameLevel.LEVEL_4]: [
    {
      id: 'santa_compana',
      name: 'La Santa Compaña',
      region: 'España',
      image: 'https://images.unsplash.com/photo-1518398046578-8cca57782e17?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'En los bosques más umbríos de Galicia, bajo el manto de la niebla nocturna, surge la Santa Compaña, una procesión de almas en pena que recorre las encrucijadas de los caminos. Esta hueste espectral, compuesta por difuntos que portan cirios encendidos cuya luz es invisible para los ojos impuros, es liderada invariablemente por un mortal vivo. Este líder, condenado a vagar cada noche sin descanso, porta una cruz y un caldero de agua bendita, y su salud se deteriora progresivamente hasta que logra traspasar su carga a otro incauto. El avistamiento de la Santa Compaña no solo constituye un presagio de muerte inminente para algún allegado, sino que representa la conexión liminal entre el mundo de los vivos y el más allá. Solo aquellos con facultades espirituales especiales o aquellos que se encuentran en el umbral de su propio fin son capaces de percibir el gélido viento que precede a su paso.',
      readingQuestion: { text: '¿Qué condición debe cumplirse para que el líder mortal sea liberado de su carga?', options: ['Debe rezar mil oraciones', 'Debe morir de cansancio', 'Debe traspasar la carga a otra persona', 'Debe encontrar un tesoro enterrado'], correctIndex: 2 },
      grammarQuestion: { text: 'Es imperativo que el líder _____ (encontrar) un sucesor pronto.', options: ['encuentra', 'encontró', 'encuentre', 'encontrara'], correctIndex: 2 },
      relicName: 'Cruz de Roble'
    },
    {
      id: 'cuelebre',
      name: 'El Cuélebre',
      region: 'España',
      image: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El Cuélebre es una criatura mítica de la mitología asturiana y leonesa, descrita como una serpiente alada de proporciones colosales cuyas escamas son tan resistentes que resultan impenetrables para cualquier arma convencional. Este dragón habita en cavernas profundas, bajo ruinas o en acantilados marinos, donde custodia celosamente tesoros antiguos o ninfas del agua conocidas como Xanas. Con el paso de los siglos, sus escamas se vuelven tan gruesas que el Cuélebre se ve obligado a abandonar la tierra y sumergirse en los océanos profundos, donde su tamaño ya no supone un impedimento. Se dice que su aliento es sulfuroso y capaz de marchitar la vegetación circundante, y que su rugido puede provocar desprendimientos de rocas. Solo durante la noche de San Juan su vigilancia disminuye, permitiendo a los más audaces intentar sustraer una mínima parte de sus riquezas acumuladas.',
      readingQuestion: { text: '¿Qué sucede con el Cuélebre cuando sus escamas se vuelven demasiado gruesas?', options: ['Aprende a volar más alto', 'Se retira a los océanos profundos', 'Muere de vejez', 'Se convierte en piedra'], correctIndex: 1 },
      grammarQuestion: { text: 'Si las armas _____ (ser) más potentes, habríamos vencido.', options: ['son', 'serían', 'fueran', 'hayan sido'], correctIndex: 2 },
      relicName: 'Escama Dorada'
    },
    {
      id: 'ojancanu',
      name: 'El Ojáncanu',
      region: 'España',
      image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'Encarnación de la maldad pura y el caos en la mitología cántabra, el Ojáncanu es un gigante cíclope de fuerza hercúlea que habita en las grutas más recónditas de las montañas. Cubierto de un pelaje áspero y rojizo, este ser se dedica a asolar los valles, destruyendo puentes, cegando fuentes y robando ganado por el simple placer de sembrar la desolación. A pesar de su apariencia aterradora, posee una debilidad oculta en su larga barba: un único pelo blanco que, si fuera arrancado, causaría su muerte inmediata. Sin embargo, acercarse lo suficiente a esta bestia para realizar tal proeza es una misión suicida, ya que su único ojo posee una visión infrarroja capaz de detectar el calor de cualquier ser vivo incluso en la oscuridad más absoluta. Su existencia es el contrapunto necesario a la Anjana, el hada protectora de los bosques, manteniendo así un equilibrio precario entre la creación y la destrucción.',
      readingQuestion: { text: '¿Cuál es la debilidad mortal y secreta del Ojáncanu?', options: ['Su ojo sensible a la luz', 'Un pelo blanco en su barba', 'El miedo al agua bendita', 'La falta de velocidad'], correctIndex: 1 },
      grammarQuestion: { text: 'Aunque el gigante _____ (tener) mucha fuerza, carece de astucia.', options: ['tiene', 'tenga', 'tuvo', 'tendría'], correctIndex: 1 },
      relicName: 'Ojo de Ágata'
    },
    {
      id: 'dip',
      name: 'El Dip',
      region: 'España',
      image: 'https://images.unsplash.com/photo-1541336318489-08365860d5b1?auto=format&fit=crop&w=400&h=300&q=80',
      story: 'El Dip es una de las criaturas más singulares del folclore catalán, específicamente de la zona de Pratdip. Se trata de un perro de color negro azabache, de aspecto demacrado y diabólico, que destaca por tener una de sus patas delanteras más corta que la otra, lo que le confiere un andar cojeante y errático. Lejos de ser un animal inofensivo, el Dip es una entidad vampírica que se alimenta de la sangre del ganado y, en ocasiones, de personas que se aventuran solas por los caminos rurales al anochecer. En el escudo del pueblo de Pratdip todavía se puede apreciar la figura de este animal, testificando la influencia histórica del mito. Se cree que es un emisario del propio demonio y que su sola mirada puede paralizar a la presa de terror. Para combatirlo, los antiguos habitantes solían llevar amuletos de hierro y ruda, pues se dice que el metal frío es la única sustancia capaz de herir su piel sobrenatural.',
      readingQuestion: { text: '¿Cómo se refleja la importancia del mito del Dip en la actualidad?', options: ['En las fiestas de verano', 'En el escudo del pueblo de Pratdip', 'En los libros de cocina local', 'En el nombre de las montañas'], correctIndex: 1 },
      grammarQuestion: { text: 'No creo que el animal _____ (poder) entrar en la iglesia.', options: ['puede', 'pueda', 'pudo', 'podía'], correctIndex: 1 },
      relicName: 'Diente de Plata'
    }
  ]
};

export const FINAL_BOSSES: Record<GameLevel, Monster> = {
  [GameLevel.LEVEL_1]: {
    id: 'boss_1',
    name: 'El Quetzalcóatl Corrupto',
    region: 'Templo Antiguo',
    image: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&w=800&h=600&q=80',
    story: 'La serpiente emplumada ha sido corrompida por la oscuridad antigua.',
    readingQuestion: { text: '', options: [], correctIndex: 0 },
    grammarQuestion: { text: '', options: [], correctIndex: 0 },
    relicName: ''
  },
  [GameLevel.LEVEL_2]: {
    id: 'boss_2',
    name: 'El Señor de Xibalbá',
    region: 'Inframundo Maya',
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&h=600&q=80',
    story: 'El soberano del miedo reclama las almas de los valientes.',
    readingQuestion: { text: '', options: [], correctIndex: 0 },
    grammarQuestion: { text: '', options: [], correctIndex: 0 },
    relicName: ''
  },
  [GameLevel.LEVEL_3]: {
    id: 'boss_3',
    name: 'La Serpiente Amaru',
    region: 'Cimas de los Andes',
    image: 'https://images.unsplash.com/photo-1520114050309-88981f4a46a6?auto=format&fit=crop&w=800&h=600&q=80',
    story: 'Una serpiente de dos cabezas que controla las tormentas y el rayo.',
    readingQuestion: { text: '', options: [], correctIndex: 0 },
    grammarQuestion: { text: '', options: [], correctIndex: 0 },
    relicName: ''
  },
  [GameLevel.LEVEL_4]: {
    id: 'boss_4',
    name: 'El Dragón del Teide',
    region: 'Volcanes de Canarias',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&h=600&q=80',
    story: 'La bestia de fuego que duerme bajo el volcán más alto ha despertado.',
    readingQuestion: { text: '', options: [], correctIndex: 0 },
    grammarQuestion: { text: '', options: [], correctIndex: 0 },
    relicName: ''
  }
};
