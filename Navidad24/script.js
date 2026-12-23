/* ============================================
   24 PUERTAS - Script principal
   ============================================ */

const CONFIG = {
  // Nombres
  para: "Enana",
  de: "Melón",

  // Año del calendario (importante para el bloqueo por fecha)
  año: 2026,

  // Pon esto en true si quieres poder abrir todas las puertas
  modoVistaPrevia: false,
};

const DIAS = [
  {
    dia: 1,
    texto: `Hoy, 1 de diciembre de 2026, empieza nuestra primera Navidad juntitos, la primera de infinitas que vamos a vivir juntitos miamor. Y me hace super feliz saber que hace tan solo 13 días empezamos una nueva etapa en nuestra vida amor, y ahora, porfin estamos juntitos.
    
    Han pasado exactamente 246 días desde la primera vez que hablamos (unos 8 meses y un día jejej). Hemos vivido un montón de aventuras en estos 8 meses y me hace más feliz de lo que puedes imaginarte recordar todos los momentos que hemos vivido juntitos, y me hace aún más feliz el pensar que tenemos toda una vida por delante para crecer juntitos, vernos cumplir nuestras metas, formar una familia, construir nuestro hogar y vivir toda una vida juntitos miamor, solos tú y yo, por el resto de nuestros días.
    
    Tengo muchísimas ganitas de pasar estas navidades contigo mivida y sé que quiero pasar todos los días del año a tu lado por el resto de mi vida. Eres el amor de mi vida Enana, y lo vas a ser siempre. T'estimoooo infinitameeenntttt amooorrr de la meva vidaaaaaa 🥹❤️❤️❤️.`,
    foto: "imagenes/dia1.jpg"
  },
  {
    dia: 2,
    texto: `Esta fotito me recuerda lo mucho que me haces reír y como, aunque tenga un mal día, siempre consigues sacarme una sonrisa simplemente estando a mi ladito.

    Hoy quería recordarte lo mucho que adoro tu forma de ser y la verguenza 0 que tienes para todo miamor, y me encanta porque me la contagias y haces que contigo pueda hacer cosas que de normal me darían más verguencita porque ya sabes que yo soy un pelin más introvertido jejejej, y ADORO poder ser super extrovertido contigo miamooorrr.

    Me encanta poder ser yo mismo contigo mivida y adoro que tú seas tú misma amor y espero que siempre seas así conmigo miamor porque cuando eres tú misma siempre te veo feliz, y tu sonrisa es mi cosa favorita en este mundo 🥹❤️.`,
    foto: "imagenes/dia2.jpg"
  },
  {
    dia: 3,
    texto: `Recuerdo cuando me acompañaste a comprar ropa al granvia y me compré esa camiseta rosa y el pantalón de lino blanco para poder ir matching contigo mivida.
    
    Me encanta hacer cualquier plan contigo, sea ir de compras, cocinar, dar un paseo, ver una peli o simplemente estar habrazos mivida.  En resumen, adoro hacer cualquier plan contigo no por el hecho de que el plan sea chulo, sino porque lo estoy haciendo CONTIGO miamor, tú presencia es lo q hace que mis días sean especiales, ya que eres mi luz cuando todo esta oscuro, y eres la razon de mi alegria miamor, te amo con locura mividaaaaa 🥹❤️❤️.`,
    foto: "imagenes/dia3.jpg"
  },
  {
    dia: 4,
    texto: `ADORO este tipo de fotos miamor, porque cada vez que las veo me hacen descojonarme y me dan ternura porque aunque salgamos en unas poses bien chuletas jejejej, salimos siendo nosotros mismos, y eso me encanta porque nunca había podido ser yo mismo con ninguna persona y contigo me siento tan feliz tan cómodo y tan tranquilo que puedo ser yo mismo siempre al 100% y adoro que contigo pueda sacar esa parte de mí sin siquiera esforzarme, porque tú me provocas esa naturalidad y comodidad para poder estar contigo siendo yo mismo al 100% y sin tener que contenerme porque sé que te encanto tal y como soy y tú a mí me encantas tal y como eres mivida, y me vas a encantar siempre para toda la vida mi amor. 
    
    Quiero estar toda la vida a tu ladito y quiero que nos echemos muchísimas más fotitos como estas mividaaaa porque me encantan y porque quiero un montón de fotos contigo y las quiero todas siempre contigo y solo contigo mividaaa te lo sellooooo 😘🍍❤️ T’estimooooo infinitttttamenttttt amoooorrr de la meva vidaaaaaa❤️❤️❤️. `,
    foto: "imagenes/dia4.jpg"
  },
  {
    dia: 5,
    texto: `Ya estamos a día cinco miamooooorrrr y mañana es tu cumpleeeeee. Por fin 17 añitos yaaaa,  mi bebé se hace mayor y ahora eres un Terodactilo como yo miamooorrr q soy un fósil jejejje.  Te adoro tantísimo amooorrrr y la foto de hoy me encanta, como todas nuestras fotitos mi vida jejejje, porque es la primera vez que nos comimos un helado y la primera vez que perdí una apuesta contigo (porque vaya paliza me pegaste al FIFA) y me encanta recordarlo porque sinceramente me encantan hacer esas apuestas contigo porque nos lo pasamos bien jugando y compitiendo pero siempre desde el cariño y del amor y me encanta mivida.
    
    Disfruto muchísimo pasar tiempo contigo miamoooorrrr y quiero hacer un montón de apuestas de esas, pero ninguna hal futbolín porque me vas a pegar una paliza y voy a perder segurisimo jejej, aunque me gustaria intentar ganrteee jejejeje. Siempre podemos apostarnos un helado de limón y frambuesa amoooorrr y a ver quiennnn ganaaaa jejejje. Gane quien gane voy a disfrutar muchisimo mivida porque adoro pasar tiempo contigo porque cuando estoy contigo las cositas del dia a dia me parecen super especiales miamor y es gracias a ti. Me encanta hacer cualquier cosa porque la hago contigo mi amor y eso es lo que hace que los planes sean especiales. El hecho de que tú estés a mi ladito hace que mi vida sea infinitamente más especial. T'estimooooo infinitaaaamentttttt amoooorrr de la meva vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia5.jpg"
  },
  {
    dia: 6,
    texto: `Felicidadeeeeessssss miamoooooorrrrr, hoy es día seis y es tu cumpleañoosssss mividaaaa hoy cumples 17 añitosssss mi pequeño fósil y cada vez te me haces más mayorrrr 🥹❤️. Quería empezar el día de hoy felicitándote mi amor aunque sea desde la distancia, quiero que sepas que te amo con locura y me alegra muchísimo poder celebrar un añito más del amor de mi vidaaaa. Me sabe fatal no poder estar allí hoy contigo para poder celebrarlo y disfrutar de tu día especial miamooorrrr pero en dos días podremos vernos y podrás ver los regalitos que te he preparadooo mividaaaa jejeje. 
    
    Quería recordarte que pese a la distancia siempre voy a estar enamorado de ti, igual que el primer día y más, siempre te voy a amar con locura, siempre te voy a querer, siempre voy a pensar que eres el amor de mi vida y a saberlo porque lo sé, miamor, sé que eres el amor de mi vida y sé que lo vas a ser siempre, da igual la distancia, da igual quien quiera meterse de por medio. NADA ni NADIE va a poder cambiar mi amor hacia ti mivida y sé que siempre voy a querer vivir mi vida a tu ladito. Se q no quiero que haya nadie más porque tú eres el amor de mi vida, tú miamor eres lo que siempre he querido y tú mivida eres la única persona con la que quiero pasar el resto de mi vida. Quiero formar una familia contigo, quiero construir un hogar contigo miamor y quiero vivir una y infinitas vidas a tu ladito amooorrr de mi vidaaaa.
    
    Enanaaa te amo con locura, y espero q puedas disfrutar muchisismo de tu díaaaaa miamoooorrr. Siento no poder estar aquí pero en dos días volveré y volveremos a estar abrazaditos mividaaa. Disfruta muchísimo de tu día con tus papis  miamooorrr y nunca te olvides, de q da igual donde estemos, siempre te voy a amar con locura y siempre vas a ser el amor de mi vida. Felices 17 mi enana preciosa t'estimoooo infinitamentttt amooorrr de la meva vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia6.jpg"
  },
  {
    dia: 7,
    texto: `Ya llevamos una semanita de Navidad mividaaaa. Te echo muchisisisiimoooo de menos miamoooorrr, ojala poder estar contigo ahora mismo mivida y ojalá pudiera estar abrazándote super fuerteee, pero ya queda poquito miamorrr, mañana mismo podremos vernos amoooorrrr yujuuuuuuu.
    
    La foto de hoy me encanta igual que todas nuestras fotitos miamor, y una de las razones por la q esta foto me encanta es porque se ve súper claro lo muchisisimooo que nos queremos y que los dos haríamos cualquier cosa el uno por el otro porque en esta foto que tú te pusiste un papelito cuando estabamos en el Gran Vía y te pusiste ese papelito en el labio y yo cogí y me puse otro papelito para ir los dos matchingggg y los dos como tapándonos la heridita esa que teniassss miamorrrrr y me gusta la foto porque es una forma tonta de demostrar que te voy a querer en las buenas y en las malas mivida y de que pase lo que pase o estemos en la situación en la que estemos, yo no te voy a abandonar nunca y no me voy a ir nunca miamorrr, y siempre me voy a quedar para apoyarte en las pequeñas cositas y en las grandes, sea la situación que sea, sea buena o sea mala miamor. Y sé que tú haces y harías lo mismo por mí mividaaa y por eso me encanta esta fotito. Te echo muchísimo de menos mividaaaa y por suerte mañana mismo ya podremos vernossss jejejje. Te adoro infinito amor de mi vida eres la mejor. Besitosssss 😘😘❤️❤️.`,
    foto: "imagenes/dia7.jpg"
  },
  {
    dia: 8,
    texto: `Hoy porfin nos vemos miamoooorrr y voy a darte un abrazooo superrr fuerteeee en cuanto te veaaaa mividaaa. Tambieennn te daré tus regalitoooosss, y espero que te encantennn, porque la vd es q los he echo con muchisisimooo amoooorrr. Les he puesto muchisisiissmasss ganas porque quería que quedara súper bonito y perfectooo, y espero que te gustennn mividaaaa.
    
    La foto de hoy es la primera fotito que nos echamos que fue el día en que nos dimos nuestro primer besitoooo jejejej. Creo que es bastante evidente por qué me encanta esta foto miamorrr. Esta fecha marca el inicio de todo, como nos empezamos a conocer, como nos empezamos a gustar y como nos empezamos a enamorar el uno del otro. Yo desde ese día supe con claridad, miamor, que quería que fueras tú, quería que fueras tú mi próxima novia, quería que fueras tú mi mujer y quería que fueras tú la chica con quien pasara el resto de mi vida, y lo sigo queriendo. No ha habido ni un solo día desde entonces en el que no haya pensado que tú eres el amor de mi vida, miamorrr. Te amo muchísimo más de lo que puedas imaginarte mivida, y tengo muchísimas ganas de pasar el resto de nuestros días juntitos y formar una familia a tu ladito miamooorrr. Te adoroooo infinitamente amooorrr de la mi vidaaaaaa 🥹❤️❤️.`,
    foto: "imagenes/dia8.jpg"
  },
  {
    dia: 9,
    texto: `Esta es otra fotito en la que salimos preciosos miamooorrr, y me encanta porque salimos siendo nosotros mismos y eso es algo que adoro mividaaa. 
    
    Se q ya te lo he dicho muchas veces y te lo repito miamoorrr, adoro poder ser yo mismo contigo porque siento que eres mi lugar seguro y contigo puedo ser feliz, puedo ser yo mismo y puedo estar tranquilo porque sé que no me vas a juzgar ni me vas a hacer daño. Confío en ti mivida, he confiado siempre y lo voy a hacer siempre porque sé que nunca me harías daño y sé que siempre te voy a amar ocn locura y voy a confiar en ti miamoooorrrr.
    
    Eres mi lugar seguro mivida, nunca me había sentido así de feliz, tranquilo y seguro con una persona y tú eres la única que me ha hecho sentir así miamor, y quiero que sigas siendo la única que me haga sentir así por el resto de mi vida. Te amoooo mi enanaaaa preciosaaaaa❤️❤️.`,
    foto: "imagenes/dia9.jpg"
  },
  {
    dia: 10,
    texto: `Esta foto fue una de las primeras que nos echamos en el insti y me encanta porque estamos los dos guiñando el ojo y tú estás agarrandome el brazo que tanto te gusta.
    
    Me gusta esta foto porque al final, el insti fue donde empezó todo, donde se cruzaron las primeras miradas, donde te pegué los primeros repasos jejej, donde intercambiamos las primeras palabras, fue en este insti, y pensar que entre tanta gente en este mundo me cruzé contigo, que sé que eres el amor de mi vida me hace creer en el destino miamor, porque sé que tú y yo estábamos destinados a estar juntos y vamos a estarlo por el resto de nuestras vidas miamoooorrrr porque yo quiero estarlo. Yo quiero estar contigo el resto de mi vida y sé que tú quieres lo mismo mivida, así que hagámoslo realidad miamooorrr, voy a quererte y amarte con locura por el resto de mi vida miamor te lo sello 😘🍍❤️.`,
    foto: "imagenes/dia10.jpg"
  },
  {
    dia: 11,
    texto: `Hoy es día 11 jejejeje como mi número en la equipación de basket amooorr. Siempre me ha gustado ese número, principalmente porque era mi número de lista desde pequeñito. Pero otro de los motivos por los q me gusta este numero es porque a las 11:11 es la hora especial esta que se usa para pedir deseos miamooorrr y yo cada vez q llega esa hora pido el deseo de NO pasar toda una vida a tu ladito y que NO nos vaya genial a los dos miamooorrr, (obviamente hay q decir lo contrario para no estropearlo miamor jejejej. 
    
    Mi mayor deseo es que seamos felices juntitos mivida, solo tú y yo. (esta vez si q no lo he negado miamorrr ehhh 🙂) porque es lo que más deseo en este mundo es vivir a tu ladito, disfrutar a tu ladito, crecer a tu ladito, formar una familia y un hogar contigo miamor, y vivir infinitas historias durante toda nuestra vidaaaa. Eres lo que más quiero en este mundo y eres lo que más he querido nunca en este mundo miamooorrr. Te amo tantísimo mivida de verdad no te haces ni una sola idea de lo mucho que te quiero. 
    
    Y el deseo que voy a pedir hoy es que te vaya genial en la operación de la muela del juicio mivida, que no te duela, q no te hagan sufrir mucho y que salgas de allí sin dolor. Espero que te vaya genial mi vidaaa.  Muchísima suerte miamooorrrr tengo muchisisismas ganitassss de verteeeee. Te adoro con locura mividaaaaa 😘❤️❤️. `,
    foto: "imagenes/dia11.jpg"
  },
  {
    dia: 12,
    texto: `Ya estamos a mitad de camino miamor y ya llevamos 12 días de Navidad. Aun nos quedan otros 12 para el 24 y unos cuantos más para que se acaben las vacacionessss de  navidadddd q ni siquiera hemos empezado aun 😭. Tengo muchisimasssss ganitas de hacer muchísimos planes estas Navidades contigo miamor.
    
    No sé qué planes habremos hecho hasta ahora pero si hoy tienes energias despues de la operación de ayer podemos irnos a la empresa de mi madre a zampar como gordos aunque sé que seguramente no tendras la boca muy fina como para ir a comer ahora mi amor porque habiendo te hecho ayer la operación de la muela del juicio pues es normal pero si no siempre que te apetezca si te encuentras bien puedes venir y hacerme compañía mi amor porque a mí me encanta estar a tu ladito sea para lo que sea adoro el plan siempre que sea contigo mivida porque tú eres la que hace que los planes sean especiales amor y tú eres la que me alegra los días cada día de mi vida y te doy las gracias por eso miamor por hacer cada día de mi vida muchísimo más feliz. Te amo infinitooooo amor de mi vidaaaa❤️❤️.`,
    foto: "imagenes/dia12.jpg"
  },
  {
    dia: 13,
    texto: `La fotito de hoy miamor es bastante reciente, pero me encanta igual porque los muñequitos estos los compré pensando en los dos porque me parecia un plan súper chulo ponernos a montar unos legos los dos juntito,  y que los legos fueran de Stitch que yo sé que te encanta el Stitch y que encima fueran uno como el Stitch y la Stitch el novio y la novia pues me encantó mi amor, en cuanto lo vi me acordé de ti y lo compré porque me encanta hacer este tipo de planes contigo mivida y cualquier tipo de plan.
    
    Adoro hacer estos planes contigo miamor porque me lo paso genial y mi niño pequeño vuelve a salir a la luz porque siempre que estoy contigo puedo sacar esa parte de mí amoorrr y me encanta porque siento que puedo ser yo mismo y adoro que me quieras tal y como soy mividaaa y yo obviamente a ti te amo con locura tal y como eres mivida y lo voy a hacer siempre miamor. Tengo muchísimas ganas de construir más legos contigo y de hacer un montón de planes los dos juntitossss miamoooorrrrr. T’estimooooo infinitamentttt amooooorrrr de la meva vidaaaaa ❤️❤️.`,
    foto: "imagenes/dia13.jpg"
  },
  {
    dia: 14,
    texto: `Hoy es lunes 14 mi amor y ya quedan 10 días para el 24, va que ya queda poquito para las Navidades y para empezar las vacaciones de Navidad y poder tener muchísimo tiempo libre para hacer un montón de planes juntitos miamooooorrrrr.  Bua la foto de hoy es el sitio donde quedábamos en el patio para ir a dar una vuelta y nos ibamos a los bancos esos de al lado de la gasolinera. 
    
    Recuerdo q la primera vez que fuimos allí me cayo una araña en la cabeza jajajajaj. Me encanta la de pequeños momentos que hemos pasado en esos bancos porque aunque hayan sido pocos han sido contigo y eso los convierten automáticamente en momentos especiales y me encantaría seguir pasando muchísimos momentos a tu ladito miamor sean pequeñitos o grandes, mientras sea a tu ladito yo seré el niño más feliz del mundo 🥹❤️.`,
    foto: "imagenes/dia14.jpg"
  },
  {
    dia: 15,
    texto: `Dia 15 mi amor y esta fotito fue de cuando salimos de fiesta los dos juntitoossss. Me encantó salir de fiesta contigo mi vida pero sí que es verdad que, como te digo siempre mi amor, preferiría 1000 veces quedarme en casita contigo, abrazaditos debajo de una manta con nuestros pijamas a juego y viendo una peli de miedo o disfrutando de un dia de novios donde estemos los dos cocinando y viendo muchas pelisss y después nos quedaramos los dos abrazaditos y dormiditossss.
    
    Prefierooo esos planes mil veces antes q salir de fiesta amor, y si salgo de fiesta quiero salir contigoooo pq es cuando mejor me lo paso mividaaaa. Cualquier tipo de plan contigo me encanta mi amor pero sí que es verdad que prefiero quedarme en casita y disfrutar de una peli y estar los dos abrazaditos tranquilos que estar por ahí de fiesta a las 3:00 de la mañana muriéndome de sueño mividaaaa, eso si miamoorrr siempre que el plan sea contigo yo aceptooooo miamooooorrrrr.`,
    foto: "imagenes/dia15.jpg"
  },
  {
    dia: 16,
    texto: `Bueno mivida en esta fotito se demuestra lo bajita que eres y la cabeza que te saco miamoooorrrr jejejej, y madre mía vaya rayo de sol q me sale de la frente por dios jajajajajaj. Pero me encanta igualmente la fotito mivida porque tú sales preciosa como siempre y si no me equivoco ibamos los dos matchinggg.
    
    Me encanta ir combinando contigo mividaaaa sé que te lo he dicho muchas veces, pero es que me encanta de verdad tengo muchísimas ganas de que lleguen ya las vacaciones y ya queda un poquito menos, y poder estar a tu ladito mi amor y disfrutar contigo de estas Navidades y llevar mucha ropa a juegoooo mividaaaa. Te amo con locura muchísimo más de lo que te imaginas y nunca voy a dejar de hacerlo mi amor siempre vas a ser mi niña preciosa y siempre vas a ser el amor de mi vida.  Siempre vamos a ser tú y yo solitos por el resto de nuestras vidas miamorrrr te lo sellooooo 😘🍍❤️. `,
    foto: "imagenes/dia16.jpg"
  },
  {
    dia: 17,
    texto: `Bua miamor, como entraron ese día los creeps madre mia estaban buenisimoooosss, pero no tan buenos como tuuuuu mividaaaaa jejejej, me acuerdo de como nos pusimos como unos gorditos ahí a comer creepes en el puerto miamooorrr jejejje. De verdad q no tienes ni idea de lo mucho q adoro q los dos tengamos mentalidad de gordito mivida jejej. Porque es q encima estamos los dos tremendos mivida si es q estams buenisimoooosss y somos preciosos miamooorrr (tu mas q yo jejeje). Mivida tu sonrisa en esta fotito, igual que en todas las fotitos miamor, es preciosa.
    
    De vd q nunca voy a cansar de repetirte lo muchisisimo q me encanta verte sonreír mivida, y sé que te lo digo muchas veces mi amor pero es q tu sonrisa y tu felicidad causan la mía miamooorrr. Verte sonreír es lo único que necesito para ser feliz miamooorrr, solo con ver una esa sonrisa tan bonita que tienes mivida y verte reír ya soy el niño más feliz del mundoooo. Y espero poder seguir haciéndote feliz por el resto de nuestras vidas miamor porque mi objetivo es que lleguemos juntitos a viejitos y que seas la mujer más feliz del mundo a mi ladito. T'estimooooo infiniiiittt amoooorrr de la meva vidaaaa❤️❤️.`,
    foto: "imagenes/dia17.jpg"
  },
  {
    dia: 18,
    texto: `Miamoooorrr hoy cumplimos un mes ya oficialmente juntitossss y con la coña llevamos ya más de ocho meses desde que nos conocimos mividaaaa. Es una locura en verdad, todo el tiempo que ha pasado y todo lo que hemos vivido juntitos. Feliz mes-aniversario o como se le llame a esto miamoooorrrrr. Adoro esta foto de cuando nos fuimos a la playa a Castefa que yo iba totalmente de blanco que parecía un médico y miamooorr q ibas preciosa y te pusiste mi gorra que dijiste que tenías cara de pato en la foto miamor pero es mentira mividaaaa pq estabas preciosa y puntoooooo.
    
    Me encantó ir a la playa contigo miamooorrrr, me lo pasé super bieeennnn mividaaa y disfruté muchísimo porque estaba contigo miamor y porque el plan era contigo. Ahora hace un poquillo de frío para ir a la playa pero siempre podemos ir con la bici o a patinar sobre hielo o hacer un montón de planes navideños miamooorrr y ya volveremos a la playa este veranito o antes si quieres jejjeje. Por mí podemos ir a la playa y meternos ahora en el aguita lo que estará bien fresquita jejej. Eso si, yo sere el que lo pase peor porque tu resistencia al firo es increíble mividaaaaa.
    
    Buenoooo mividaaaaa, feliz mes-aniversario, un mes ya ehhh amooorrr que rápido pasa el tiempo mividaaa pero es normal, porque contigo soy feliz y cuando eres feliz el tiempo pasa muy rápidoooo. Te adoro infinito mivida tengo muchísimas ganas de cumplir muchísimos más mes-aniversarios y aniversarios y días de boda y de todo miamor tengo muchísimas ganas de de crecer a tu ladito y de formar una familia contigo y de querernos para toda la vida. Te adoroooooo infinitamenteeeee amooorrr d emi vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia18.jpg"
  },
  {
    dia: 19,
    texto: `En esta fotitooo miamooorrr, sacando un poco de quicio a tu padre pobrecito jajajja, los dos vestidos con la camiseta de España y pintandonos la cara en mi casita para celebrar el mundial. Que es el primer mundial que vemos juntos y va y gana España.
    
    Eso fue una señal miamooorrr. Eso es porque estábamos destinados a estar juntos mi vida eso fue una señal más clara imposible jejejej. Me encanta miamooorrr formar recuerdos a tu ladito, y quiero crear muchisisiismoosss mas recuerdossss bonitossss y todos a tu laditoooo miamoooorrr. Me hace feliz ver las fotitos y recordar esos momentos a tu ladito mivida porque recuerdo lo feliz q fuimos en ese momento y lo felices q somos los dos juntitos ahora y me muero de la felicidadddd.
    
    Ya verás miamooorrr que el próximo mundial, que obviamente estaremos juntitos también lo volveremos a ganar con España o quién sabe igual luego lo ganamos con Cataluña si ha conseguido independizarse, nunca se sabe miamooorrr jejeje pero yo lo disfrutare al maximo juegue quien juegue y gane quien gane si puedo verlo contigo mivida y estar a tu ladito durante el mundiallll miamoooorrr. Te adoro infinito amor de mi vida y tengo muchísimas gannitassss de pasar una vida entera a tu ladito por si no te lo había dicho ya 1000 veces miamooorrr jejejje. Te adoro infinito amor de mi vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia19.jpg"
  },
  {
    dia: 20,
    texto: `Buenooooo, miamooorrrr en esta fotito salimos con nuestro bebé, Melóncete Junior jejeje, esta fotito es reciente y me encanta igual miamooorrr pq salimos los dos súper monos y con nuestro bebé y lo adoroooo. Me lo pasé genial ese día contigo miamooorrr. Me encantó como intentaste retenerme para que no te comprara el peluche y te lo compré igualmente arrastrándote por medio de Las Arenas jejejej.
    
    No sabes lo muchisisimo q te adoro mivida, me da igual lo que piense la gente de nosotros, sinceramente pueden pensar lo que quieran, porque a mí me importa una mierda lo q pienesen o puedan decir. A mí lo único que me importa es que sé que contigo soy el niño más feliz del mundo y sé que te quiero a ti y solo a ti para toda mi vida mi amor y que te voy a querer toda mi vida y que no voy a querer a nadie más ni me va a importar nunca las opiniones de los demás mi amor. Quiero que seamos siempre tú y yo sin nadie más de por medio durante el resto de nuestra vidaaaaa. Quiero formar nuestra familia, nuestro hogar y crear un montón de recuerdos juntitos como el de este día miamoooorrrr y todo solo a tu ladito siempre mividaaaa te lo selloooo😘🍍❤️. T'estimooooo infinitamenttttt amoooorrr de la meva vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia20.jpg"
  },
  {
    dia: 21,
    texto: `Holaaa miamooorrrr, día 21 yaaa, y quedan solo tres días más sin contar el de hoy miamoooorrr. En la fotito de hoy toca cuando nos fuimos a la playa a probar el pádel surf mividaaaa, me encantó hacer ese plan contigooo miamoooorrrr. Me acuerdo que íbamos con un trozo de papel de plata con quicos envueltos dentro que se nos mojó y todos los quicos se mojaron JAJAJJAJA.  Nosotros haciendo malabares para que no se nos mojaron, y se acabaron mojando iguallllll. Me acuerdo de todas las fotitos que nos echamos y de las charlas que tuvimos y me encantó miamoooorrrr poder pasar ese ratito contigo y hacer ese plannnn.
    
    Tengo muchísimas ganas de volver a repetir ese plan y de hacer muchisisismooos massss planes nuevossss mividaaaaa. Tengo ganitas de volver a irme contigo y con el pádelsurf miamooorrr y pasar la tarde allí encima de la tabla con las olas y con nuestra botellita de agua que se nos cayó como tres veces al aguaaaa jejeje. Tengo muchísimas ganas mi amor de que llegue el verano para pasarlo contigo, pero también de que lleguen todas las estaciones para pasarlas contigo y de que vuelvan a llegar y otra vez y así por todos los años mi amor para poder pasarlas contigo y hacer 1000 planes distintos o repetirlos mivida contigo y solo contigooo.
    
    Mi amor me encantas. Simplemente me encantas miamoooorrr y de vd no sabes lo feliz que me haces de verdad mividaaaa no tienes ni idea de lo muchisisismoooo que te adoro y de lo q adorooo pasar tiempo a tu ladito amooorrr de mi vidaaaa 🥹❤️❤️.`,
    foto: "imagenes/dia21.jpg"
  },
  {
    dia: 22,
    texto: `Ya estamos a día 22 miamorrrr. Te he dicho alguna vez que me encanta lo bien que se te da dibujar mividaaa??? Es que tienes una vena artística que es evidente miamooorr pq es que los regalos que haces miamoorr son increíblesss de vddd que yo admiro tu habilidad para hacer manualidades miamor, me parece impresionante y me encanta la flor que me hiciste en el brazo mivida y siempre q quieras yo te dejo dibujarme lo que te apetezca miamooorrrr. Algún día me tatuaré tus ojos miamor en el bracito izquierdo en el lado que me dijiste tú jejjeje, y más cositas que ya las he pensado alguna vez mivida y q seran una sorpresita que ya las veras cuando me las tatue miamooorrr jejejej pq tengo algun plan que otro y me molaria hacérme unos cuantos tatoos mividaaaa.
    
    Tambiennnn tengo ganitas de qu enos hagamos una  ajuego miamor siempre que tu quierassss obviamenteeee, pero me encantaria que nos hicieramos un tatuajeeee los dos juntitossss miamoooorrrr. Y me encantaria porque un tatuaje es para toda la vida y yo tengo claro que quiero pasar toda la vida contigo miamoooorrrr nunca he tenido ni una sola duda de esto y sé que no las voy a tener nunca en mi vida porque eres el amor de mi vida y te amo con locura y sé que eso se va a mantener por el resto de nuestras vidas porque quiero que se mantenga miamoooorrr. Te adorooooooo infinitooooo miamooooorrrr ❤️❤️❤️.`,
    foto: "imagenes/dia22.jpg"
  },
  {
    dia: 23,
    texto: `Miamooooorrrr mañana ya es Navidadddddd y el regalo qu emas quiero para estas navidades eres tuuuuu mividaaaaa. Tú eres todo lo que siempre he soñado miamooorrr, tú eres lo que siempre he querido y ahora que por fin estamos juntitos no pienso soltarte nunca mividaaaa. Pienso casarte, pienso hacerte dos bombos o todos los que tú me pidas miamooorrrr jejejej y pienso vivir toda una vida contigo y solo contigo a tu laditoooo. Y más te vale que no me sueltes nunca mi amor, porque yo me apretó la correa solito todo lo que haga falta mividaaaa ya lo sabesss jejej. Mañana es nuestra primera Navidad juntitos miamooorrrr. La primera de muchas que van a haberrr mividaaaa. Tengo muchisisimas ganitas de pasar estas navidadesss contigo miamooorrrr. Te adorooooo infinitooooo amor eres el amor de mi vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia23.jpg"
  },
  {
    dia: 24,
    texto: `Felizzz Navidad miamooooorrrrr, hoy es por fin nuestra primera Navidad juntitos mividaaaa, y como no, la fotito de hoy es la que tenemos de fondo de pantalla mividaaaa, bueno aunque en esta sales sonriendo porque la que tenemos de fondo de pantalla es la otra fotitoooo miamooorrr pero adoro estas dos fotossss por iguallll mividaaaa. Esta es una de mis fotitos favoritas porque salimos los dos preciosos, queriéndonos mucho y se ve perfectamente tu sonrisa miamooorrr. Esa sonrisa de felicidad me hace el corazón grande mivida y despierta a mi niño interior mividaaaa. Y que mejor regalo de Navidad que poder ver tu sonrisa y poder tener la certeza de que eres feliz a mi ladito miamoooorrrr. Yo sé que soy el niño más feliz del mundo a tu ladito mivida y quiero seguir siendolo por el resto de nuestras vidassss. Espero que te haya gustado este calendario de adviento miamooorrr.
    
    Este es el primer regalito de Navidad que te hago pero no va a ser el último mividaaaa eso que te quede claritoooo miamoooorrr jejjeje. Feliz Navidad miamooorrr. Espero que disfrutemos juntos mucho estos días de Navidad y que lo pasemos genial juntitos, que hagamos muchos planes que nos demos muchisisimooos abrazos y besitos y que nos recordemos cada día los muchísimo que nos queremos. Te adoro infinito amor de mi vida y nunca voy a dejar de adorarte, eres lo mejor que me ha pasado nunca y quiero que seamos tú y yo juntitos para el resto de nuestra vida sin nadie más de por medio miamor, sin nada nunca con ninguna otra persona te lo sello mividaaaaa 😘🍍❤️. Quiero que seamos tu y yo hasta el final de nuestros dias miamor. Eres el amor de mi vida enana y t'estimooooo infinitamenteeee más de lo q te puedes imaginarrrrr amooorrr de mi vidaaaaaa❤️❤️❤️.`,
    foto: "imagenes/dia24.jpg"
  },
];

const STORAGE_KEY = `24puertas-${CONFIG.para}-${CONFIG.año}`;
// Texto de la carta final: escríbelo tú
const CARTA_FINAL = `
Hola miamor, ya estamos a 24 de diciembre y hoy has abierto la última puerta de nuestro calendario. Espero que lo hayas disfrutado muchísimo y que te haya ayudado a sentirme un poquito más cerca incluso cuando no estábamos juntitos. También espero que entre todas las cartitas y las fotitos te haya quedado un poquito más claro lo muchísimo que te quiero y lo muchisiisisisimooo que te adoro amor de mi vida. Porque si miamor, eres el amor de mi vida y siempre vas a serlo. Está claro que el destino cruzó nuestros caminos para enlazarlos y que nunca más se soltasen miamor, porque tú y yo estamos hechos el uno para el otro y nunca vamos a separarnos mivida. Vamos a construir nuestra familia, nuestro hogar y nuestra historia juntitos miamor, y vamos a hacerlo los dos solitos sin nadie más de por medio mivida.

No sabes lo feliz que me hace que hayamos podido pasar juntitos nuestra primera Navidad amor y no sabes las ganitas que tengo de pasar muchisisismas navidades más contigo mivida y de hacer muchísimos planes juntitos y de disfrutar de nuestra compañía y de todas las aventuras que viviremos juntitos miamor. Espero que te haya encantado este calendario de adviento miamooorrr. Y feliz Navidad mivida jejeje. Yo ya tengo todo lo que siempre he deseado mivida porque te tengo a ti a mi ladito miamor. Eres lo que siempre he querido miamor y eres mi regalo de Navidad perfecto. Te adoroooooo infinitamenteeeee amoooorrrr de mi vidaaaaa ❤️❤️❤️.
`;

// ---------- Utilidades ----------

function obtenerPuertasAbiertas() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function guardarPuertaAbierta(dia) {
  const abiertas = obtenerPuertasAbiertas();
  if (!abiertas.includes(dia)) {
    abiertas.push(dia);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(abiertas));
  }
}

function hoyEs() {
  const ahora = new Date();
  return {
    año: ahora.getFullYear(),
    mes: ahora.getMonth() + 1, // 1-12
    dia: ahora.getDate(),
  };
}

function sePuedeAbrir(dia) {
  if (CONFIG.modoVistaPrevia) return true;

  const { año, mes, dia: diaHoy } = hoyEs();

  // Solo se puede abrir en diciembre del año configurado
  if (año !== CONFIG.año || mes !== 12) {
    // Si aún no es diciembre, solo dejamos abrir si ya la abrió antes
    return obtenerPuertasAbiertas().includes(dia);
  }

  // En diciembre: se puede abrir si el día ya llegó o si ya la abrió
  return dia <= diaHoy || obtenerPuertasAbiertas().includes(dia);
}

function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.remove("oculto");

  clearTimeout(mostrarToast._timer);
  mostrarToast._timer = setTimeout(() => {
    toast.classList.add("oculto");
  }, 2800);
}

const LAYOUT = [
  // Fila 1
  { dia: 7, col: 1, row: 1, w: 1, h: 1 },
  { dia: 15, col: 2, row: 1, w: 1, h: 1 },
  { dia: 1, col: 3, row: 1, w: 2, h: 1 },
  { dia: 22, col: 5, row: 1, w: 1, h: 1 },
  { dia: 10, col: 6, row: 1, w: 1, h: 1 },

  // Fila 2-3 (la 24 es grande)
  { dia: 24, col: 1, row: 2, w: 2, h: 2 },
  { dia: 4, col: 3, row: 2, w: 1, h: 1 },
  { dia: 13, col: 4, row: 2, w: 1, h: 2 },
  { dia: 9, col: 5, row: 2, w: 2, h: 1 },

  // Continuación
  { dia: 20, col: 3, row: 3, w: 1, h: 1 },
  { dia: 18, col: 5, row: 3, w: 1, h: 1 },
  { dia: 2, col: 6, row: 3, w: 1, h: 1 },

  // Fila 4
  { dia: 5, col: 1, row: 4, w: 1, h: 1 },
  { dia: 16, col: 2, row: 4, w: 1, h: 1 },
  { dia: 11, col: 3, row: 4, w: 2, h: 1 },
  { dia: 3, col: 5, row: 4, w: 1, h: 2 },
  { dia: 23, col: 6, row: 4, w: 1, h: 1 },

  // Fila 5
  { dia: 19, col: 1, row: 5, w: 1, h: 2 },
  { dia: 8, col: 2, row: 5, w: 1, h: 1 },
  { dia: 14, col: 3, row: 5, w: 1, h: 1 },
  { dia: 12, col: 4, row: 5, w: 1, h: 1 },
  { dia: 21, col: 6, row: 5, w: 1, h: 2 },

  // Fila 6
  { dia: 17, col: 2, row: 6, w: 2, h: 1 },
  { dia: 6, col: 4, row: 6, w: 2, h: 1 },
];

function crearPuertas() {
  const rejilla = document.getElementById("rejilla-puertas");
  const abiertas = obtenerPuertasAbiertas();

  LAYOUT.forEach((item) => {
    const { dia: numero, col, row, w, h } = item;
    const data = DIAS.find((d) => d.dia === numero) || { dia: numero, texto: "", foto: "" };
    const estaAbierta = abiertas.includes(numero);
    const disponible = sePuedeAbrir(numero);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "puerta";
    btn.dataset.dia = numero;
    btn.setAttribute("aria-label", `Puerta ${numero}`);

    // Posición y tamaño exactos en la rejilla
    btn.style.gridColumn = `${col} / span ${w}`;
    btn.style.gridRow = `${row} / span ${h}`;

    if (numero === 24) btn.classList.add("especial");
    if (w >= 2 || h >= 2) btn.classList.add("destacada");
    if (estaAbierta) btn.classList.add("abierta");
    if (!disponible && !estaAbierta) btn.classList.add("bloqueada");

    // Decidimos si mostramos la foto como portada (solo si ya está abierta y tiene foto)
    const tieneFoto = data.foto && data.foto.trim() !== "";
    const mostrarFoto = estaAbierta && tieneFoto;

    btn.innerHTML = `
      <div class="puerta-interior">
        ${mostrarFoto ? `<img src="${data.foto}" alt="Día ${numero}" class="puerta-foto">` : `<span>✦</span>`}
      </div>
      <div class="puerta-hoja">
        <span class="puerta-numero">${numero}</span>
        ${numero === 24 ? '<div class="lazo"><div class="nudo"></div></div>' : ""}
      </div>
      ${estaAbierta ? `<span class="puerta-numero-abierta">${numero}</span>` : ""}
    `;
    btn.addEventListener("click", () => abrirPuerta(numero, btn));
    rejilla.appendChild(btn);
  });
}
// ---------- Abrir puerta ----------

function abrirPuerta(dia, boton) {
  if (!sePuedeAbrir(dia)) {
    const { mes, dia: diaHoy } = hoyEs();
    if (mes !== 12) {
      mostrarToast("Aún no estamos en diciembre ❄️");
    } else {
      mostrarToast(`Aún no estamos a día ${dia}. Vuelve a probar el día ${dia} miamooorrr.`);
    }
    return;
  }

  // Marcar como abierta
  boton.classList.add("abierta");
  boton.classList.remove("bloqueada");
  guardarPuertaAbierta(dia);
  actualizarBotonCartaFinal();

  // Poner la foto como portada y el número en la esquina
  const data = DIAS.find((d) => d.dia === dia) || { texto: "Sorpresa vacía", foto: "" };
  const interior = boton.querySelector(".puerta-interior");

  if (data.foto && data.foto.trim() !== "") {
    interior.innerHTML = `<img src="${data.foto}" alt="Día ${dia}" class="puerta-foto">`;
  }

  if (!boton.querySelector(".puerta-numero-abierta")) {
    const numEsquina = document.createElement("span");
    numEsquina.className = "puerta-numero-abierta";
    numEsquina.textContent = dia;
    boton.appendChild(numEsquina);
  }

  // El día 6 celebra con tarta y confeti cada vez que se abre; el modal se abre al terminar
  if (dia === 6) {
    celebrarDia6(() => mostrarModal(dia, data));
  } else {
    mostrarModal(dia, data);
  }
}

// ---------- Modal ----------

function mostrarModal(dia, data) {
  const modal = document.getElementById("modal");
  const fotoEl = document.getElementById("modal-foto");
  const textoEl = document.getElementById("modal-texto");
  const numeroEl = document.getElementById("modal-numero");
  const tartaEl = document.getElementById("modal-tarta");

  numeroEl.textContent = `Día ${dia}`;

  const tieneFoto = data.foto && data.foto.trim() !== "";

  if (tieneFoto) {
    fotoEl.src = data.foto;
    fotoEl.alt = `Foto del día ${dia}`;
    fotoEl.classList.remove("oculto");
  } else {
    fotoEl.classList.add("oculto");
    fotoEl.removeAttribute("src");
  }

  // Tarta pequeña en la foto solo en el día 6
  tartaEl.classList.toggle("oculto", dia !== 6 || !tieneFoto);

  textoEl.textContent = data.texto || "…";

  modal.showModal();
}

// ---------- Celebración día 6 (tarta + confeti) ----------

function celebrarDia6(alTerminar) {
  const capa = document.getElementById("celebracion");
  const confeti = document.getElementById("confeti");
  const colores = ["#f5f0eb", "#e85a5a", "#d4a84b", "#f0d48a", "#c23b3b", "#7fb8c4"];
  const aleatorio = (min, max) => Math.random() * (max - min) + min;

  confeti.innerHTML = "";
  capa.classList.remove("oculto");

  const fragmento = document.createDocumentFragment();
  let finMasTardio = 0;

  for (let i = 0; i < 120; i++) {
    const pieza = document.createElement("span");
    pieza.className = "confeti-pieza";

    const retraso = aleatorio(0, 1.2);
    const duracion = aleatorio(2.8, 4);
    finMasTardio = Math.max(finMasTardio, retraso + duracion);

    pieza.style.setProperty("--x", `${aleatorio(0, 100)}vw`);
    pieza.style.setProperty("--dx", `${aleatorio(-60, 60)}px`);
    pieza.style.setProperty("--giro", `${aleatorio(-720, 720)}deg`);
    pieza.style.setProperty("--color", colores[Math.floor(Math.random() * colores.length)]);
    pieza.style.setProperty("--ancho", `${aleatorio(6, 12)}px`);
    pieza.style.setProperty("--alto", `${aleatorio(10, 18)}px`);
    pieza.style.setProperty("--retraso", `${retraso}s`);
    pieza.style.setProperty("--duracion", `${duracion}s`);

    fragmento.appendChild(pieza);
  }

  confeti.appendChild(fragmento);

  // Cuando cae el último trozo de confeti, se oculta la celebración y se abre el modal
  clearTimeout(celebrarDia6._timer);
  celebrarDia6._timer = setTimeout(() => {
    capa.classList.add("oculto");
    confeti.innerHTML = "";
    alTerminar();
  }, (finMasTardio + 0.3) * 1000);
}

function cerrarModal() {
  document.getElementById("modal").close();
}

// ---------- Carta final ----------

function todasLasPuertasVistas() {
  const abiertas = obtenerPuertasAbiertas();
  return LAYOUT.every((item) => abiertas.includes(item.dia));
}

function actualizarBotonCartaFinal() {
  const btn = document.getElementById("btn-carta-final");
  const listo = todasLasPuertasVistas();

  btn.setAttribute("aria-disabled", String(!listo));
  btn.classList.toggle("bloqueado", !listo);
}

function mostrarCartaFinal() {
  if (!todasLasPuertasVistas()) {
    mostrarToast("Abre antes las 24 puertas ❤️");
    return;
  }

  document.getElementById("carta-final-texto").textContent = CARTA_FINAL;
  document.getElementById("modal-carta-final").showModal();
}

function cerrarCartaFinal() {
  document.getElementById("modal-carta-final").close();
}

// ---------- Sobre ----------

function configurarSobre() {
  const btnSobre = document.getElementById("btn-sobre");
  const btnContinuar = document.getElementById("btn-continuar");

  const envoltorio = document.getElementById("envoltorio");
  const calendario = document.getElementById("calendario");

  // PASO 1: Abrir el sobre
  btnSobre.addEventListener("click", () => {

    btnSobre.classList.add("abierto");

    setTimeout(() => {

      // Ocultar las instrucciones
      const indicacion = document.querySelector(".envoltorio-indicacion");

      if (indicacion) {
        indicacion.classList.add("oculto");
      }

      // Mostrar el botón para entrar al calendario
      btnContinuar.classList.remove("oculto");

    }, 700);
  });

  // PASO 2: Entrar al calendario
  btnContinuar.addEventListener("click", () => {

    envoltorio.classList.add("cerrado");

    setTimeout(() => {
      calendario.classList.remove("oculto");
    }, 600);

  });
}

// ---------- Cuenta atrás ----------

function actualizarCuentaAtras() {
  const ahora = new Date();

  const inicioCartaFinal = new Date(CONFIG.año, 11, 24, 0, 0, 0);

  if (ahora >= inicioCartaFinal) {
    document.getElementById("cuenta-atras").classList.add("oculto");
    document.querySelector(".pie").classList.add("oculto");
    document.getElementById("btn-carta-final").classList.remove("oculto");
    actualizarBotonCartaFinal();
    return;
  }

  const inicioDiciembre = new Date(CONFIG.año, 11, 1, 0, 0, 0);
  const finalDiciembre = new Date(CONFIG.año, 11, 25, 0, 0, 0);

  let siguientePuerta;

  // Antes de diciembre: puerta 1
  if (ahora < inicioDiciembre) {
    siguientePuerta = inicioDiciembre;
  }

  // Durante diciembre: siguiente día a las 00:00
  else if (ahora < finalDiciembre) {
    siguientePuerta = new Date(
      CONFIG.año,
      11,
      ahora.getDate() + 1,
      0, 0, 0
    );
  }

  // Ya se han abierto todas las puertas
  else {
    document.getElementById("cuenta-atras").innerHTML =
      "<p>¡Ya están abiertas las 24 puertas! ❤️</p>";
    return;
  }

  const diferencia = siguientePuerta - ahora;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  // Mostrar los días solo si faltan 24 horas o más
  document.getElementById("unidad-dias").style.display =
    diferencia >= 24 * 60 * 60 * 1000 ? "flex" : "none";

  document.getElementById("cuenta-dias").textContent =
    String(dias).padStart(2, "0");

  document.getElementById("cuenta-horas").textContent =
    String(horas).padStart(2, "0");

  document.getElementById("cuenta-minutos").textContent =
    String(minutos).padStart(2, "0");

  document.getElementById("cuenta-segundos").textContent =
    String(segundos).padStart(2, "0");
}

// ---------- Inicialización ----------

document.addEventListener("DOMContentLoaded", () => {
  configurarSobre();
  crearPuertas();

  // Iniciar cuenta atrás
  actualizarCuentaAtras();
  setInterval(actualizarCuentaAtras, 1000);

  // Cerrar modal
  document.getElementById("btn-cerrar").addEventListener("click", cerrarModal);
  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) cerrarModal();
  });
  document.getElementById("btn-carta-final").addEventListener("click", mostrarCartaFinal);
  document.getElementById("btn-cerrar-final").addEventListener("click", cerrarCartaFinal);
  document.getElementById("modal-carta-final").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) cerrarCartaFinal();
  });
});

/* ==========================================
   GENERADOR DE NIEVE - 24 PUERTAS
   ========================================== */

(() => {
  const contenedor = document.getElementById("nieve");

  if (!contenedor) return;

  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Cantidad adaptada al dispositivo
  const esMovil = window.matchMedia(
    "(max-width: 520px)"
  ).matches;

  const cantidadCopos = esMovil ? 60 : 120;

  // Generación de números aleatorios
  const aleatorio = (min, max) =>
    Math.random() * (max - min) + min;

  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < cantidadCopos; i++) {

    const copo = document.createElement("div");
    const balanceo = document.createElement("span");

    copo.className = "copo";
    balanceo.className = "copo-balanceo";

    // Tamaño del copo
    const tamano = aleatorio(1.5, 4.5);

    // Duración de caída
    const duracion = aleatorio(18, 36);

    // Balanceo horizontal
    const tiempoBalanceo = aleatorio(3, 7);

    const desplazamiento = aleatorio(8, 30);

    // Retraso negativo: distribuye los copos
    // por toda la pantalla desde el segundo 0
    const retraso = -aleatorio(0, duracion);

    // Posición horizontal
    const posicionX = aleatorio(0, 100);

    // Profundidad simulada mediante opacidad
    const opacidad = aleatorio(0.35, 0.9);

    copo.style.setProperty(
      "--tamano",
      `${tamano}px`
    );

    copo.style.setProperty(
      "--posicion-x",
      `${posicionX}%`
    );

    copo.style.setProperty(
      "--duracion",
      `${duracion}s`
    );

    copo.style.setProperty(
      "--retraso",
      `${retraso}s`
    );

    copo.style.setProperty(
      "--balanceo",
      `${tiempoBalanceo}s`
    );

    copo.style.setProperty(
      "--desplazamiento",
      `${desplazamiento}px`
    );

    copo.style.setProperty(
      "--opacidad",
      opacidad
    );

    // Accesibilidad: nieve estática
    // cuando el usuario reduce las animaciones
    if (movimientoReducido) {
      copo.style.top = `${aleatorio(0, 100)}%`;
    }

    copo.appendChild(balanceo);
    fragmento.appendChild(copo);
  }

  // Una única inserción en el DOM
  contenedor.appendChild(fragmento);

})();