var useLerp = true;
/* anti-debug removed */
var _0x3bd213 = {
  scope: {},
};
_0x3bd213["defineProperty"] =
  "function" == typeof Object["defineProperties"]
    ? Object["defineProperty"]
    : function (_0x1aaeb8, _0x3a404e, _0x4a39c6) {
        if (_0x4a39c6["get"] || _0x4a39c6["set"])
          throw new TypeError(
            "ES3\x20does\x20not\x20support\x20getters\x20and\x20setters.",
          );
        _0x1aaeb8 != Array["prototype"] &&
          _0x1aaeb8 != Object["prototype"] &&
          (_0x1aaeb8[_0x3a404e] = _0x4a39c6["value"]);
      };
_0x3bd213["getGlobal"] = function (_0x4729bf) {
  return "undefined" != typeof window && window === _0x4729bf
    ? _0x4729bf
    : "undefined" != typeof global
      ? global
      : _0x4729bf;
};
_0x3bd213["global"] = _0x3bd213["getGlobal"](this);
_0x3bd213["polyfill"] = function (_0x283afa, _0x53c12c, _0x188ba5, _0x46ec3c) {
  if (_0x53c12c) {
    _0x188ba5 = _0x3bd213["global"];
    _0x283afa = _0x283afa["split"](".");
    for (_0x46ec3c = 0x0; _0x46ec3c < _0x283afa["length"] - 0x1; _0x46ec3c++) {
      var _0x2059b7 = _0x283afa[_0x46ec3c];
      _0x2059b7 in _0x188ba5 || (_0x188ba5[_0x2059b7] = {});
      _0x188ba5 = _0x188ba5[_0x2059b7];
    }
    _0x283afa = _0x283afa[_0x283afa["length"] - 0x1];
    _0x46ec3c = _0x188ba5[_0x283afa];
    _0x53c12c = _0x53c12c(_0x46ec3c);
    _0x53c12c != _0x46ec3c &&
      null != _0x53c12c &&
      _0x3bd213["defineProperty"](_0x188ba5, _0x283afa, {
        configurable: !0x0,
        writable: !0x0,
        value: _0x53c12c,
      });
  }
};
_0x3bd213["polyfill"](
  "Math.trunc",
  function (_0x4647c8) {
    return _0x4647c8
      ? _0x4647c8
      : function (_0x50eb4b) {
          _0x50eb4b = Number(_0x50eb4b);
          if (
            isNaN(_0x50eb4b) ||
            Infinity === _0x50eb4b ||
            -Infinity === _0x50eb4b ||
            0x0 === _0x50eb4b
          )
            return _0x50eb4b;
          var _0xd8684d = Math["floor"](Math["abs"](_0x50eb4b));
          return 0x0 > _0x50eb4b ? -_0xd8684d : _0xd8684d;
        };
  },
  "es6-impl",
  "es3",
);
_0x3bd213["polyfill"](
  "Array.prototype.fill",
  function (_0x2e3094) {
    return _0x2e3094
      ? _0x2e3094
      : function (_0x1c4a2f, _0x2610df, _0x54ba4b) {
          var _0x42b235 = this["length"] || 0x0;
          0x0 > _0x2610df &&
            (_0x2610df = Math["max"](0x0, _0x42b235 + _0x2610df));
          if (null == _0x54ba4b || _0x54ba4b > _0x42b235) _0x54ba4b = _0x42b235;
          _0x54ba4b = Number(_0x54ba4b);
          0x0 > _0x54ba4b &&
            (_0x54ba4b = Math["max"](0x0, _0x42b235 + _0x54ba4b));
          for (
            _0x2610df = Number(_0x2610df || 0x0);
            _0x2610df < _0x54ba4b;
            _0x2610df++
          )
            this[_0x2610df] = _0x1c4a2f;
          return this;
        };
  },
  "es6-impl",
  "es3",
);
var _0x1093a9 = 246,
  _0xae7438 = true,
  _0x1e8282 = !0x1;
console["log"]("\x0a\x0a\x0a");
console["log"]("--------------------------------------------");
console["log"]("");
console["log"]("#    #  ####  #####  ######     #  ####");
console["log"]("##  ## #    # #    # #          # #    #");
console["log"]("# ## # #    # #    # #####      # #    #");
console["log"]("#    # #    # #####  #      ### # #    #");
console["log"]("#    # #    # #      #      ### # #    #");
console["log"]("#    #  ####  #      ###### ### #  ####");
console["log"]("___ Mope.ioв„ў Copyright (2017-present) Mopeio Ltd. ___");
console["log"]("--------------------------------------------");
console["log"](
  "-----------Game Version " +
    _0x1093a9 +
    (_0x1e8282 ? " (BETA)" : "") +
    " ----------------",
);
console["log"]("\n\n\n");
var cNum_leftClick = 0x1,
  cNum_rightClick = 0x2,
  cNum_SBupgrade = 0x3,
  cNum_SBdowngrade = 0x4,
  cNum_watershoot = 0x5,
  cNum_keyD = 0x6,
  cNum_keyE = 0x7,
  o_rockHill = 0x8,
  fight_bestOf9 = 0x9,
  o_lake = 0xa,
  o_lakeIsland = 0xb,
  o_biome_ocean = 0xc,
  o_hidingHoleOcean = 0xd,
  o_abilityGObj = 0xe,
  o_fruitTree = 0xf,
  o_biome_arctic = 0x10,
  o_arcticIce = 0x11,
  o_fireBall = 0x12,
  o_snowBall = 0x13,
  o_berry = 0x14,
  o_water = 0x15,
  o_mushroom = 0x16,
  o_lillypad = 0x17,
  o_bigMushroom = 0x18,
  o_bigMushroomBush = 0x19,
  o_plankton = 0x1a,
  o_berryBush = 0x1b,
  o_planktonBush = 0x1c,
  o_banana = 0x1d,
  o_coconut = 0x1e,
  o_raspberry = 0x1f,
  o_pear = 0x20,
  o_beach = 0x21,
  o_biome_ocean_extraWater = 0x22,
  o_seaweed = 0x23,
  o_starfish = 0x24,
  o_kelp = 0x25,
  o_clam = 0x26,
  o_conchShell = 0x27,
  o_river = 0x28,
  o_volcano = 0x2a,
  o_lava = 0x2b,
  o_lavaLake = 0x2c,
  o_healingStone = 0x2e,
  o_biome_volcano = 0x2f,
  o_arcticNut = 0x30,
  o_carrot = 0x31,
  o_watermelon = 0x32,
  o_watermelonSlice = 0x33,
  o_meatSmall = 0x34,
  o_meatMedium = 0x35,
  o_meatLarge = 0x36,
  o_biome_poison = 0x37,
  o_poisonBerry = 0x38,
  o_spiderWeb = 0x39,
  o_bog = 0x3a,
  o_poisonBall = 0x3b,
  o_cloudBerry = 0x3c,
  o_flock = 0x3d,
  o_flockspot = 0x3e,
  o_egg = 0x3f,
  o_sleigh = 0x40,
  o_quill = 0x41,
  o_ostrichEgg = 0x42,
  o_waterDrop = 0x43,
  o_beeHive = 0x44,
  o_honeyComb = 0x45,
  o_fire = 0x46,
  o_fireTornado = 0x47,
  o_sinkHole = 0x48,
  o_DangerAreaCircle = 0x49,
  o_animalCarcass = 0x4a,
  o_chilli = 0x4b,
  o_safeArea = 0x4c,
  o_spawnEgg = 0x4d,
  o_teamStone = 0x4e,
  o_biome_desert = 0x4f,
  o_iceCrystal = 0x50,
  o_camelSpit = 0x51,
  o_cactus = 0x52,
  o_dustCloud = 0x53,
  o_bone = 0x54,
  o_sweatPoison = 0x55,
  o_poisonPool = 0x56,
  o_flytrap = 0x57,
  o_flytrapMouth = 0x58,
  o_mango = 0x59,
  o_dateFruit = 0x5a,
  o_melon = 0x5b,
  o_melonSlice = 0x5c,
  o_cactusPear = 0x5d,
  o_walnut = 0x5e,
  o_orange = 0x5f,
  o_aloeveraPlant = 0x60,
  o_aloeveraLeaf = 0x61,
  o_antHill = 0x62,
  o_quickSand = 0x63,
  o_oasis = 0x64,
  o_tree = 0x65,
  _0x30ffd8 = {
    customClassesForOType: {},
    setClassForAnimalType: function (_0x3c1370, _0x4b0955) {
      this["setCustomClassForGameObjType"](
        _0x3c1370,
        cNum_rightClick,
        _0x4b0955,
      );
    },
    setCustomClassForGameObjType: function (_0x1e125b, _0x5eeaa3, _0x31b88f) {
      this["customClassesForOType"][_0x5eeaa3] ||
        (this["customClassesForOType"][_0x5eeaa3] = {
          oTypeMainClass: null,
          secondaryTypeClasses: {},
        });
      var _0x3d9ba3 = this["customClassesForOType"][_0x5eeaa3];
      null == _0x31b88f
        ? (null != _0x3d9ba3["oTypeMainClass"] &&
            console["log"](
              "ERROR 'GameObjType.setCustomClassForGameObjType': a class (" +
                this["customClassesForOType"][_0x5eeaa3] +
                ") is already set for oType " +
                _0x5eeaa3 +
                "! Check for duplicate calls!",
            ),
          (_0x3d9ba3["oTypeMainClass"] = _0x1e125b))
        : (_0x31b88f in _0x3d9ba3["secondaryTypeClasses"] &&
            console["log"](
              "ERROR\x20\x27GameObjType.setCustomClassForGameObjType\x27:\x20a\x20class\x20is\x20already\x20set\x20for\x20oType\x20" +
                _0x5eeaa3 +
                " AND secondaryType (eg. animalType) " +
                _0x31b88f +
                "! Check for duplicate calls!",
            ),
          (_0x3d9ba3["secondaryTypeClasses"][_0x31b88f] = _0x1e125b));
      this["onClassSet"](_0x1e125b, _0x5eeaa3, _0x31b88f);
    },
    getClassForGameObjType: function (_0x4ecda8, _0x1b4cdf) {
      if (_0x4ecda8 in this["customClassesForOType"]) {
        var _0x4b0cab = this["customClassesForOType"][_0x4ecda8];
        return null == _0x1b4cdf || 0x0 == _0x1b4cdf
          ? _0x4b0cab["oTypeMainClass"]
          : _0x1b4cdf in _0x4b0cab["secondaryTypeClasses"]
            ? _0x4b0cab["secondaryTypeClasses"][_0x1b4cdf]
            : _0x4b0cab["oTypeMainClass"];
      }
      return _0x297890;
    },
    newlyVis_createGameObjFromMsg: function (_0x3cade7) {
      var _0x3870e8 = _0x3cade7["readUInt8"](),
        _0x15c1e6 = null;
      if (_0x3870e8 == cNum_rightClick || _0x3870e8 == o_abilityGObj)
        _0x15c1e6 = _0x3cade7["readUInt8"]();
      var _0x234aa4 = _0x30ffd8["createGameObjOfOType"](_0x3870e8, _0x15c1e6);
      _0x234aa4["worldUpd_readMsgNewlyVisible"](
        _0x3cade7,
        _0x3870e8,
        _0x15c1e6,
      );
      return _0x234aa4;
    },
    createGameObjOfOType: function (_0x39fb55, _0x4c8ab6) {
      return new (this["getClassForGameObjType"](_0x39fb55, _0x4c8ab6))(
        _0x39fb55,
        _0x4c8ab6,
      );
    },
    onClassSet: function (_0x379822) {},
  },
  a_mouse = 0x1,
  a_rabbit = 0x2,
  a_pig = 0x3,
  a_fox = 0x4,
  a_deer = 0x5,
  a_mole = 0x6,
  a_zebra = 0x7,
  a_lion = 0x8,
  a_bigCat = 0x9,
  a_bear = 0xa,
  a_croc = 0xb,
  a_rhino = 0xc,
  a_hippo = 0xd,
  a_dragn = 0xe,
  a_shrimp = 0xf,
  a_trout = 0x10,
  a_crab = 0x11,
  a_squid = 0x12,
  a_shark = 0x13,
  a_stingray = 0x14,
  a_turtle = 0x15,
  a_seaHorse = 0x16,
  a_jellyFish = 0x17,
  a_kraken = 0x18,
  a_pufferFish = 0x19,
  a_killerWhale = 0x1a,
  a_swordfish = 0x1b,
  a_gorilla = 0x1c,
  a_octopus = 0x1d,
  a_wolf = 0x1e,
  a_arcticHare = 0x1f,
  a_yeti = 0x20,
  a_chipmunk = 0x21,
  a_muskox = 0x22,
  a_penguin = 0x23,
  a_polarBear = 0x24,
  a_seal = 0x25,
  a_snowLeopard = 0x26,
  a_walrus = 0x27,
  a_reindeer = 0x28,
  a_arcticFox = 0x29,
  a_wolverine = 0x2a,
  a_mammoth = 0x2b,
  a_donkey = 0x2c,
  a_snail = 0x2d,
  a_blackDragon = 0x2e,
  a_sabertoothTiger = 0x2f,
  a_elephant = 0x30,
  a_blueWhale = 0x31,
  a_cobra = 0x32,
  a_boaConstrictor = 0x33,
  a_giantSpider = 0x34,
  a_trex = 0x35,
  a_tiger = 0x36,
  a_giraffe = 0x37,
  a_eagle = 0x38,
  a_hedgehog = 0x39,
  a_duck = 0x3a,
  a_duckling = 0x3b,
  a_lemming = 0x3c,
  a_kingCrab = 0x3d,
  a_frog = 0x3e,
  a_ostrich = 0x3f,
  a_pelican = 0x40,
  a_falcon = 0x41,
  a_snowyOwl = 0x42,
  a_honeyBee = 0x43,
  a_phoenix = 0x44,
  a_ostrichBaby = 0x45,
  a_seaMonster = 0x46,
  a_landMonster = 0x47,
  a_iceMonster = 0x48,
  a_dinoMonster = 0x49,
  a_pigeon = 0x4a,
  a_toucan = 0x4b,
  a_macaw = 0x4c,
  a_flamingo = 0x4d,
  a_cassowary = 0x4e,
  a_chicken = 0x4f,
  a_woodpecker = 0x50,
  a_peacock = 0x51,
  a_kangarooRat = 0x52,
  a_desertChipmunk = 0x53,
  a_meerkat = 0x54,
  a_gazelle = 0x55,
  a_armadillo = 0x56,
  a_fennecFox = 0x57,
  a_camel = 0x58,
  a_warthog = 0x59,
  a_hyena = 0x5a,
  a_rattleSnake = 0x5b,
  a_vulture = 0x5c,
  a_bison = 0x5d,
  a_komodoDragon = 0x5e,
  a_giantScorpion = 0x5f,
  a_pterodactyl = 0x60,
  a_gobiBear = 0x61,
  a_blackWidow = 0x62,
  a_bulletAnt = 0x63,
  infoForAnimalType = function (_0x35c8e7) {
    var _0x2eca5f = {};
    switch (_0x35c8e7) {
      case a_snail:
        _0x2eca5f["aniName"] = "Snail";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "You\x27re\x20a\x20super\x20slow\x20snail!";
        _0x2eca5f["aniCol"] = "#fcc02b";
        _0x2eca5f["skinName"] = "snail";
        break;
      case a_mouse:
        _0x2eca5f["aniName"] = "Mouse";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "";
        _0x2eca5f["aniCol"] = "#9BA9B9";
        _0x2eca5f["skinName"] = "mouse";
        break;
      case a_rabbit:
        _0x2eca5f["aniName"] = "Rabbit";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to RABBIT! \nPress W to burrow a hole to hide in!";
        _0x2eca5f["aniCol"] = "#AA937E";
        _0x2eca5f["skinName"] = "rabbit";
        break;
      case a_pig:
        _0x2eca5f["aniName"] = "Pig";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to PIG!\n Pigs move FAST through MUD! (Can use 'stink' on mud/ hiding holes!)";
        _0x2eca5f["aniCol"] = "#DD6BD4";
        _0x2eca5f["skinName"] = "pig";
        break;
      case a_fox:
        _0x2eca5f["aniName"] = "Fox";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to FOX! ,\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
        _0x2eca5f["aniCol"] = "#FF9D43";
        _0x2eca5f["skinName"] = "fox";
        break;
      case a_deer:
        _0x2eca5f["aniName"] = "Deer";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20DEER!\x20\x0aPress\x20W\x20to\x20dig\x20up\x20food!\x20\x0aDig\x20in\x20mud\x20for\x20better\x20food!\x0a\x20Hint:Check\x20water\x20areas\x20for\x20new\x20food\x20sources!";
        _0x2eca5f["aniCol"] = "#C4773E";
        _0x2eca5f["skinName"] = "deer";
        break;
      case a_mole:
        _0x2eca5f["aniName"] = "Mole";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to MOLE!\n Hold W to dig underground!\nGo under anything, do surprise attacks!";
        _0x2eca5f["aniCol"] = "#4C4A45";
        _0x2eca5f["skinName"] = "mole";
        break;
      case a_zebra:
        _0x2eca5f["aniName"] = "Zebra";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20ZEBRA!\x20\x0aPress\x20W\x20to\x20kick\x20side\x20ways!";
        _0x2eca5f["aniCol"] = "#FFFFFF";
        _0x2eca5f["skinName"] = "zebra";
        break;
      case a_lion:
        _0x2eca5f["aniName"] = "Lion";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to LION!\n Press W to release a mighty ROAR (Rawr!)!";
        _0x2eca5f["aniCol"] = "#f8c923";
        _0x2eca5f["skinName"] = "lion";
        break;
      case a_bigCat:
        _0x2eca5f["aniName"] = "CHEETAH";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to CHEETAH!\n Press W to get a speed boost! (Every 8 seconds)!";
        _0x2eca5f["aniCol"] = "#CAC05B";
        _0x2eca5f["skinName"] = "bigcat/cheetah";
        break;
      case a_bear:
        _0x2eca5f["aniName"] = "Bear";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20BEAR!\x0a\x20Bears\x20climb\x20through\x20green\x20hills!\x20(Press\x20W\x20to\x20use\x20your\x20claw!)";
        _0x2eca5f["aniCol"] = "#99591C";
        _0x2eca5f["skinName"] = "bear";
        break;
      case a_croc:
        _0x2eca5f["aniName"] = "Croc";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to CROCODILE!\n Press W to bite and drag around animals! \n+ (Now hide in water spots)+ Swim well in Mud, Lakes & Oceans!";
        _0x2eca5f["aniCol"] = "#30F51C";
        _0x2eca5f["skinName"] = "croc";
        break;
      case a_hippo:
        _0x2eca5f["aniName"] = "Hippo";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to HIPPO!\nHippos are great swimmers, dominate the Lakes/Oceans/Mud!";
        _0x2eca5f["aniCol"] = "#945A99";
        _0x2eca5f["skinName"] = "hippo";
        break;
      case a_rhino:
        _0x2eca5f["aniName"] = "Rhino";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to RHINO!\n Press W to CHARGE with your mighty horn!";
        _0x2eca5f["aniCol"] = "#94a3a9";
        _0x2eca5f["skinName"] = "rhino";
        break;
      case a_shrimp:
        _0x2eca5f["aniName"] = "Shrimp";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "";
        _0x2eca5f["aniCol"] = "#f88e37";
        _0x2eca5f["skinName"] = "shrimp";
        break;
      case a_trout:
        _0x2eca5f["aniName"] = "Trout";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to TROUT!\nHint: Hold Left-click to RUN! (Uses extra water)";
        _0x2eca5f["aniCol"] = "#ac8686";
        _0x2eca5f["skinName"] = "trout";
        break;
      case a_crab:
        _0x2eca5f["aniName"] = "Crab";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to CRAB!\n Crabs can survive on dry land!\n (On land, Press W to go into your shell!)";
        _0x2eca5f["aniCol"] = "#bf2408";
        _0x2eca5f["skinName"] = "crab";
        break;
      case a_squid:
        _0x2eca5f["aniName"] = "Squid";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to SQUID!\n Squids can use INK when injured (press W!) \n+ you can hide in plankton bushes!";
        _0x2eca5f["aniCol"] = "#40dda4";
        _0x2eca5f["skinName"] = "squid";
        break;
      case a_shark:
        _0x2eca5f["aniName"] = "Shark";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to SHARK!\n A vicious predator of the oceans!";
        _0x2eca5f["aniCol"] = "#999fc6";
        _0x2eca5f["skinName"] = "shark";
        break;
      case a_seaHorse:
        _0x2eca5f["aniName"] = "Sea-horse";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "UPGRADED to SEA HORSE!\n An agile hunter!";
        _0x2eca5f["aniCol"] = "#73BE2F";
        _0x2eca5f["skinName"] = "seahorse";
        break;
      case a_jellyFish:
        _0x2eca5f["aniName"] = "Jellyfish";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to JELLYFISH!\n A slowly-turning animal that can grow quite large!";
        _0x2eca5f["aniCol"] = "#FDB9BA";
        _0x2eca5f["skinName"] = "jellyfish";
        break;
      case a_turtle:
        _0x2eca5f["aniName"] = "Turtle";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20TURTLE!\x0a\x20Lives\x20well\x20on\x20land\x20&\x20water!\x20(On\x20land,\x20Press\x20W\x20to\x20go\x20into\x20your\x20shell!)";
        _0x2eca5f["aniCol"] = "#502E1A";
        _0x2eca5f["skinName"] = "turtle";
        break;
      case a_stingray:
        _0x2eca5f["aniName"] = "Stringray";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to STINGRAY!\n Use electic shock (Release W key!) to shock animals! \n(Takes time to recharge)";
        _0x2eca5f["aniCol"] = "#164336";
        _0x2eca5f["skinName"] = "stingray";
        break;
      case a_kraken:
        _0x2eca5f["aniName"] = "The Kraken";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to THE KRAKEN!\n Terrorize the oceans, and be feared by all!\n (Release W to use whirlpool ability!)";
        _0x2eca5f["aniCol"] = "#64a034";
        _0x2eca5f["skinName"] = "kraken";
        break;
      case a_pufferFish:
        _0x2eca5f["aniName"] = "Pufferfish";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to PUFFERFISH!\n (Hold W to inflate- become spiky, and dangerous to touch!)";
        _0x2eca5f["aniCol"] = "#6C5C2C";
        _0x2eca5f["skinName"] = "pufferfish";
        break;
      case a_killerWhale:
        _0x2eca5f["aniName"] = "Killer Whale";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Killer Whale! \nWhales blow out water when diving! (And sometimes other loot!)";
        _0x2eca5f["aniCol"] = "#141414";
        _0x2eca5f["skinName"] = "killerwhale";
        break;
      case a_swordfish:
        _0x2eca5f["aniName"] = "Swordfish";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20(Press\x20W\x20to\x20rush\x20with\x20your\x20sharp\x20nose!)";
        _0x2eca5f["aniCol"] = "#689CD7";
        _0x2eca5f["skinName"] = "swordfish";
        break;
      case a_gorilla:
        _0x2eca5f["aniName"] = "Gorilla";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Gorillas are very fast on hills/trees!\n Press W to throw bananas! (from trees)";
        _0x2eca5f["aniCol"] = "#323232";
        _0x2eca5f["skinName"] = "gorilla";
        break;
      case a_octopus:
        _0x2eca5f["aniName"] = "Octopus";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Octopus!\nHold W to use your 'Disguise' ability!\n(Hint: wait for prey to bite you- they get stunned!)";
        _0x2eca5f["aniCol"] = "#ff8340";
        _0x2eca5f["skinName"] = "octopus";
        break;
      case a_dragn:
        _0x2eca5f["aniName"] = "Dragon";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20" +
          _0x2eca5f["aniName"] +
          "!\n (You're amazing!) \nFly over everything, Hold W to shoot fire!";
        _0x2eca5f["aniCol"] = "#22FF8A";
        _0x2eca5f["skinName"] = "dragon";
        break;
      case a_blackDragon:
        _0x2eca5f["aniName"] = "Black Dragon";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Black dragons drink lava instead of water! Black dragons only heal on healing stones/lava!";
        _0x2eca5f["aniCol"] = "black";
        _0x2eca5f["skinName"] = "blackdragon";
        break;
      case a_giantSpider:
        _0x2eca5f["aniName"] = "Giant Spider";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20" +
          _0x2eca5f["aniName"] +
          "!\n Place web around the game to catch prey!";
        _0x2eca5f["aniCol"] = "black";
        _0x2eca5f["skinName"] = "giantSpider";
        break;
      case a_cobra:
        _0x2eca5f["aniName"] = "Cobra";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20" +
          _0x2eca5f["aniName"] +
          "!\x0a\x20Hold\x20W\x20to\x20Spit\x20venom,\x20and\x20poison\x20animals\x20with\x20your\x20bite!";
        _0x2eca5f["aniCol"] = "black";
        _0x2eca5f["skinName"] = "cobra";
        break;
      case a_boaConstrictor:
        _0x2eca5f["aniName"] = "Boa Constrictor";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20Coil\x20and\x20suffocate\x20other\x20animals!";
        _0x2eca5f["aniCol"] = "black";
        _0x2eca5f["skinName"] = "boaConstrictor";
        break;
      case a_trex:
        _0x2eca5f["aniName"] = "T-REX";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          " The Dinosaur!\n This ancient dinosaur has powerful jaws that can drag prey around!!";
        _0x2eca5f["aniCol"] = "#862A2A";
        _0x2eca5f["skinName"] = "trex";
        break;
      case a_tiger:
        _0x2eca5f["aniName"] = "Tiger";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20Tiger!\x0a\x20Tigers\x20can\x20launch\x20an\x20ambush\x20attack\x20(HOLD\x20W\x20to\x20grow\x20a\x20bush)\x20Release\x20to\x20attack!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "tiger";
        break;
      case a_giraffe:
        _0x2eca5f["aniName"] = "Giraffe";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20Giraffe!\x0aGiraffe\x20have\x20huge\x20legs\x20and\x20stomp\x20anyone\x20in\x20their\x20way!";
        _0x2eca5f["aniCol"] = "#E9BD23";
        _0x2eca5f["skinName"] = "giraffe";
        break;
      case a_eagle:
        _0x2eca5f["aniName"] = "Eagle";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Eagle!\nEagles can fly up other animals in the air! !\n";
        _0x2eca5f["aniCol"] = "#5b400d";
        _0x2eca5f["skinName"] = "eagle";
        break;
      case a_arcticFox:
        _0x2eca5f["aniName"] = "Arctic Fox";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
        _0x2eca5f["aniCol"] = "#CFCFCF";
        _0x2eca5f["skinName"] = "arctic/arcticfox";
        break;
      case a_arcticHare:
        _0x2eca5f["aniName"] = "Arctic Hare";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20\x0aPress\x20W\x20to\x20burrow\x20a\x20hole\x20to\x20hide\x20in!";
        _0x2eca5f["aniCol"] = "#D5D5D5";
        _0x2eca5f["skinName"] = "arctic/arctichare";
        break;
      case a_yeti:
        _0x2eca5f["aniName"] = "The Yeti!";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n So it really exists... \n Hold W to turn into snow, release W to freeeeeze!";
        _0x2eca5f["aniCol"] = "#839eb5";
        _0x2eca5f["skinName"] = "arctic/yeti";
        break;
      case a_chipmunk:
        _0x2eca5f["aniName"] = "Chipmunk";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "";
        _0x2eca5f["aniCol"] = "#A77C30";
        _0x2eca5f["skinName"] = "arctic/chipmunk";
        break;
      case a_muskox:
        _0x2eca5f["aniName"] = "Muskox";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Press W to charge with your horns! \nPlus move decently on ice!";
        _0x2eca5f["aniCol"] = "#231f18";
        _0x2eca5f["skinName"] = "arctic/muskox";
        break;
      case a_penguin:
        _0x2eca5f["aniName"] = "Penguin";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Left-click to run!\n (HOLD W to slide FAST on ice)!";
        _0x2eca5f["aniCol"] = "#FFFFFF";
        _0x2eca5f["skinName"] = "arctic/penguin";
        break;
      case a_polarBear:
        _0x2eca5f["aniName"] = "Polar Bear";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20Polar\x20bears\x20can\x20climb\x20hills!\x20\x0a+\x20They\x27re\x20amazing\x20swimmers!";
        _0x2eca5f["aniCol"] = "#e4e4e4";
        _0x2eca5f["skinName"] = "arctic/polarbear";
        break;
      case a_seal:
        _0x2eca5f["aniName"] = "Seal";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Seals can slide on ice (Hold W) + can climb hills (rocks too!)";
        _0x2eca5f["aniCol"] = "#cfcfcf";
        _0x2eca5f["skinName"] = "arctic/seal";
        break;
      case a_snowLeopard:
        _0x2eca5f["aniName"] = "Snow leopard";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20Press\x20W\x20to\x20get\x20a\x20speed\x20boost!\x20(Every\x208\x20seconds)!";
        _0x2eca5f["aniCol"] = "#cfcfcf";
        _0x2eca5f["skinName"] = "arctic/snowleopard";
        break;
      case a_walrus:
        _0x2eca5f["aniName"] = "Walrus";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n You can slide on ice (Hold W) + can climb hills (rocks too!)";
        _0x2eca5f["aniCol"] = "#633838";
        _0x2eca5f["skinName"] = "arctic/walrus";
        break;
      case a_reindeer:
        _0x2eca5f["aniName"] = "Reindeer";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Press W to dig up food! \n Your sharp hooves let you turn very well on ice!";
        _0x2eca5f["aniCol"] = "#a68976";
        _0x2eca5f["skinName"] = "arctic/reindeer";
        break;
      case a_wolf:
        _0x2eca5f["aniName"] = "Wolf";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\x0a\x20Wolf\x20paws\x20turn\x20very\x20well\x20on\x20ice!\x0a\x20Press\x20W\x20to\x20howl!";
        _0x2eca5f["aniCol"] = "#6B6B6B";
        _0x2eca5f["skinName"] = "arctic/wolf";
        break;
      case a_wolverine:
        _0x2eca5f["aniName"] = "Wolverine";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Press W to Let out a Powerful GROWL! (Knocks back prey!)";
        _0x2eca5f["aniCol"] = "#843A0F";
        _0x2eca5f["skinName"] = "arctic/wolverine";
        break;
      case a_mammoth:
        _0x2eca5f["aniName"] = "Mammoth";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Press W to roll snowballs with your trunk!\n The bigger the snowball gets, the longer the freeze!";
        _0x2eca5f["aniCol"] = "#9d4717";
        _0x2eca5f["skinName"] = "arctic/mammoth";
        break;
      case a_donkey:
        _0x2eca5f["aniName"] = "Donkey";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Press W to Kick any animal behind you";
        _0x2eca5f["aniCol"] = "#8c7c64";
        _0x2eca5f["skinName"] = "donkey";
        break;
      case a_sabertoothTiger:
        _0x2eca5f["aniName"] = "Sabertooth Tiger";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Sabertooth Tiger!\nSabertooth Tigers are great swimmers, dominate the Lakes/Oceans/Mud!";
        _0x2eca5f["aniCol"] = "#945A99";
        _0x2eca5f["skinName"] = "sabertoothtiger";
        break;
      case a_elephant:
        _0x2eca5f["aniName"] = "Elephant";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to " +
          _0x2eca5f["aniName"] +
          "!\n Use your long trunk to attack and eat food!";
        _0x2eca5f["aniCol"] = "#945A99";
        _0x2eca5f["skinName"] = "elephant";
        break;
      case a_blueWhale:
        _0x2eca5f["aniName"] = "Blue Whale";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Blue Whale!\n Smash with your powerful tail!";
        _0x2eca5f["aniCol"] = "#945A99";
        _0x2eca5f["skinName"] = "bluewhale";
        break;
      case a_duckling:
        _0x2eca5f["aniName"] = "Duckling";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "UPGRADED to a DUCK!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "duck/duckling";
        break;
      case a_hedgehog:
        _0x2eca5f["aniName"] = "Hedgehog";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED\x20to\x20Hedgehog!\x0a\x20(Hold\x20W\x20to\x20become\x20spiky,\x20and\x20dangerous\x20to\x20touch!)";
        _0x2eca5f["aniCol"] = "#5b400d";
        _0x2eca5f["skinName"] = "hedgehog";
        break;
      case a_kingCrab:
        _0x2eca5f["aniName"] = "King\x20Crab";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "UPGRADED to a KING CRAB!";
        _0x2eca5f["aniCol"] = "#971f0e";
        _0x2eca5f["skinName"] = "kingcrab";
        break;
      case a_lemming:
        _0x2eca5f["aniName"] = "Lemming";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "";
        _0x2eca5f["aniCol"] = "#A77C30";
        _0x2eca5f["skinName"] = "arctic/lemming";
        break;
      case a_frog:
        _0x2eca5f["aniName"] = "Frog";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "UPGRADED\x20to\x20Frog!!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "frog/frog";
        break;
      case a_ostrich:
        _0x2eca5f["aniName"] = "Ostrich";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Ostrich! Lay eggs to hatch babies! \nCommand babies by placing your crosshair (right-click/W)-\n They can attack prey!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "ostrich/ostrich";
        break;
      case a_pelican:
        _0x2eca5f["aniName"] = "Pelican";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Pelican! \nPick up water (and prey!) in your mouth,\nfly, and drop water on prey! (press W again)";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "pelican/pelican";
        break;
      case a_falcon:
        _0x2eca5f["aniName"] = "Falcon";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Falcon! \nFly, and do a powerful dive attack! Aim it well.";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "falcon/falcon";
        break;
      case a_snowyOwl:
        _0x2eca5f["aniName"] = "Snowy Owl";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Snowy Owl!\n Aim the crosshair, \n right click/W when it's on top of prey, to attack!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "snowyowl/snowyowl";
        break;
      case a_ostrichBaby:
        _0x2eca5f["aniName"] = "Baby\x20Ostrich";
        _0x2eca5f["aniDesc"] = "";
        _0x2eca5f["upgradeText"] = "UPGRADED\x20to\x20Baby\x20Ostrich!!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "ostrich/baby-ostrich";
        break;
      case a_phoenix:
        _0x2eca5f["aniName"] = "Phoenix";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Phoenix!\nCreate powerful fire tornados to burn your enemies alive!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "phoenix/phoenix";
        break;
      case a_seaMonster:
        _0x2eca5f["aniName"] = "Sea Monster";
        _0x2eca5f["upgradeText"] = "UPGRADED to Sea Monster!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "seamonster";
        break;
      case a_landMonster:
        _0x2eca5f["aniName"] = "Land\x20Monster";
        _0x2eca5f["upgradeText"] = "UPGRADED to Land Monster!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "landmonster";
        break;
      case a_iceMonster:
        _0x2eca5f["aniName"] = "Ice Monster";
        _0x2eca5f["upgradeText"] = "UPGRADED to Ice Monster!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "icemonster";
        break;
      case a_dinoMonster:
        _0x2eca5f["aniName"] = "Dino Monster";
        _0x2eca5f["upgradeText"] = "UPGRADED to Dino Monster!";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "dinomonster";
        break;
      case a_pigeon:
        _0x2eca5f["aniName"] = "Pigeon";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Pigeon!\nHold W to fly around. ";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "pigeon/pigeon";
        break;
      case a_toucan:
        _0x2eca5f["aniName"] = "Toucan";
        _0x2eca5f["upgradeText"] =
          "UPGRADED to Toucan!\nHold W to fly around. ";
        _0x2eca5f["aniCol"] = "#FF9000";
        _0x2eca5f["skinName"] = "toucan/toucan";
        break;
      default:
        ((_0x2eca5f["aniName"] = "(Animal)"),
          (_0x2eca5f["aniDesc"] = ""),
          (_0x2eca5f["aniCol"] = "#000000"),
          (_0x2eca5f["upgradeText"] = "UPGRADED!"));
    }
    return _0x2eca5f;
  };
function _0x426383() {}
var ability_dive = 0x65,
  ability_none = 0x0,
  ability_digUnderground = 0x1,
  ability_shell = 0x2,
  ability_stingRayShock = 0x3,
  ability_squidInk = 0x4,
  ability_krakenSpec = 0x5,
  ability_whaleBlow = 0x6,
  ability_octoDisguise = 0x7,
  ability_iceSlide = 0x8,
  ability_charge = 0x9,
  ability_pufferFishPuff = 0xa,
  ability_yetiTransform = 0xb,
  ability_wolfHowl = 0xc,
  ability_snowShot = 0xd,
  ability_clawSlash = 0xe,
  ability_extraBoost = 0xf,
  ability_snowPoop = 0x10,
  ability_mammothThrow = 0x11,
  ability_lionRoar = 0x12,
  ability_fireShoot = 0x13,
  ability_backLegKick = 0x14,
  ability_crocWaterGrab = 0x15,
  ability_makeHidingHole = 0x16,
  ability_foxhidingHoleKickout = 0x17,
  ability_fruitThrow = 0x18,
  ability_foodSlowDig = 0x19,
  ability_jellyFishSting = 0x1a,
  ability_spawnGrass = 0x1b,
  ability_orcaWave = 0x1c,
  ability_fireShoot2 = 0x1e,
  ability_elephantTrunkSmack = 0x1f,
  ability_whaleTailHit = 0x20,
  ability_sabertoothJawAttack = 0x21,
  ability_cobraVenomSpit = 0x22,
  ability_spiderWeb = 0x23,
  ability_boaSuffocate = 0x24,
  ability_trexShake = 0x25,
  ability_tiger = 0x26,
  ability_tigerSlash = 0x27,
  ability_tigerJump = 0x28,
  ability_pounce = 0x29,
  ability_giraffeStomp = 0x2a,
  ability_zebraKick = 0x2b,
  ability_sharkBite = 0x2e,
  ability_eagleAttack = 0x2f,
  ability_fart = 0x30,
  ability_hedgehogAttack = 0x31,
  ability_crabSmash = 0x33,
  ability_ostrich = 0x36,
  ability_pelican = 0x37,
  ability_waterSplash = 0x38,
  ability_falconAttack = 0x39,
  ability_owlAttack = 0x3a,
  ability_targetCircle = 0x3b,
  ability_honeyBee = 0x3c,
  ability_phoenix = 0x3d,
  ability_bearSlash = 0x3e,
  ability_seamonsterSpec = 0x3f,
  ability_pigeon = 0x40,
  ability_toucan = 0x41,
  ability_landmonsterSpec = 0x42,
  ability_1v1 = 0x43,
  ability_1v1Arena = 0x44,
  ability_iceMonster = 0x45,
  ability_headBang = 0x46,
  ability_macaw = 0x47,
  ability_flamingo = 0x48,
  ability_cassowary = 0x49,
  ability_chicken = 0x4a,
  ability_woodpecker = 0x4b,
  ability_peacock = 0x4c,
  ability_gazelle = 0x4d,
  ability_armadillo = 0x4e,
  ability_desertChipmunk = 0x4f,
  ability_meerkat = 0x50,
  ability_fennecFox = 0x51,
  ability_gobiBear = 0x52,
  ability_camelSpit = 0x53,
  ability_hyena = 0x56,
  ability_rattleSnake = 0x57,
  ability_vulture = 0x58,
  ability_bison = 0x59,
  ability_komodoDragon = 0x5a,
  ability_scorpion = 0x5b,
  ability_blackWidow = 0x5c,
  ability_pterodactyl = 0x5d,
  ability_flytrap = 0x5e,
  ability_blackDragonTailSlap = 0x5f,
  ability_flyHigh = 0x5d,
  ability_antGrab = 0x61,
  ability_blueWhaleShock = 0x62;
ability_kingDragonFirestream = 0x63;
var infoForAbilityT = function (_0x111116) {
    var _0x23e91f = {},
      _0x15b582 = _0x521331[joystickDirArrowAngle];
    switch (_0x111116) {
      case ability_gobiBear:
        _0x23e91f["abilName"] = "Bear Attack";
        _0x23e91f["abilImg"] = "skins/desert/gobibear/gobibear_attack.png";
        break;
      case ability_camelSpit:
        _0x23e91f["abilName"] = "Spit!";
        _0x23e91f["abilImg"] = "skins/desert/camel/spit.png";
        break;
      case ability_whaleTailHit:
        _0x23e91f["abilName"] = "Tail\x20Slap";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_elephantTrunkSmack:
        _0x23e91f["abilName"] = "Trunk\x20Hit";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_dive:
        _0x23e91f["abilName"] = "Dive";
        _0x23e91f["abilImg"] = "img/ability_dive.png";
        break;
      case ability_foodSlowDig:
        _0x23e91f["abilName"] = "Dig For Food";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_shell:
        _0x23e91f["abilName"] = "Shell";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + "2.png";
        break;
      case ability_crocWaterGrab:
        _0x23e91f["abilName"] = "Bite Drag";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_boaSuffocate:
        _0x23e91f["abilName"] = "Suffocate prey";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_pelican:
        _0x23e91f["abilName"] = "Fly\x20with\x20water";
        _0x23e91f["abilImg"] = "skins/pelican/ability_pelican.png";
        break;
      case ability_octoDisguise:
        _0x23e91f["abilName"] = "Disguise";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_makeHidingHole:
        _0x23e91f["abilName"] = "Burrow Hole";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_foxhidingHoleKickout:
        _0x23e91f["abilName"] = "Pull from Hole";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_charge:
        _0x23e91f["abilName"] = "Charge";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_mammothThrow:
        _0x23e91f["abilName"] = "Roll snow";
        _0x23e91f["abilImg"] = "img/snowball.png";
        break;
      case ability_cobraVenomSpit:
        _0x23e91f["abilName"] = "Venom\x20Spit";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_spiderWeb:
        _0x23e91f["abilName"] = "Spin\x20Web";
        _0x23e91f["abilImg"] = "img/spiderWeb.png";
        break;
      case ability_snowShot:
        _0x23e91f["abilName"] = "Throw Snow";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_snowPoop:
        _0x23e91f["abilName"] = "Drop\x20Snow";
        _0x23e91f["abilImg"] = "img/snowball.png";
        break;
      case ability_lionRoar:
        _0x23e91f["abilName"] = "Loud\x20Noise";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_clawSlash:
        _0x23e91f["abilName"] = "Claw Slash";
        _0x23e91f["abilImg"] = "img/ability_claw.png";
        break;
      case ability_squidInk:
        _0x23e91f["abilName"] = "Ink";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_stingRayShock:
        _0x23e91f["abilName"] = "Shock";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_digUnderground:
        _0x23e91f["abilName"] = "Hold\x20to\x20Dig";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_wolfHowl:
        _0x23e91f["abilName"] = "Howl";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_fruitThrow:
        _0x23e91f["abilName"] = "Throw\x20Banana";
        _0x23e91f["abilImg"] =
          "skins/0" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_orcaWave:
        _0x23e91f["abilName"] = "Cause Wave";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_extraBoost:
        _0x23e91f["abilName"] = "Extra Boost";
        _0x41418b == a_bigCat
          ? _0x15b582 &&
            ((_0x111116 = _0x15b582["animalInfo"]()),
            (_0x23e91f["abilImg"] = "skins/" + _0x111116["skinName"] + ".png"))
          : (_0x23e91f["abilImg"] =
              "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png");
        break;
      case ability_iceSlide:
        _0x23e91f["abilName"] = "Slide\x20on\x20ice";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_pufferFishPuff:
        _0x23e91f["abilName"] = "Inflate";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_hedgehogAttack:
        _0x23e91f["abilName"] = "Spikes";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + "2.png";
        break;
      case ability_fireShoot:
        _0x23e91f["abilName"] = "Fire";
        _0x23e91f["abilImg"] = "img/fire.png";
        break;
      case ability_fireShoot2:
        _0x23e91f["abilName"] = "Fire";
        _0x23e91f["abilImg"] = "img/fire.png";
        break;
      case ability_crabSmash:
        _0x23e91f["abilName"] = "Arm Smash";
        _0x23e91f["abilImg"] = "img/ability_crabSmashSkin.png";
        break;
      case ability_trexShake:
        _0x23e91f["abilName"] = "Jaws\x20Bite";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_sharkBite:
        _0x23e91f["abilName"] = "Jaws\x20Bite";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_ostrich:
        _0x23e91f["abilName"] = "Command Babies";
        _0x23e91f["abilImg"] = "skins/ostrich/ostrich-baby.png";
        break;
      case ability_owlAttack:
        _0x23e91f["abilName"] = "Target\x20prey";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_falconAttack:
        _0x23e91f["abilName"] = "Sky dive";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_tiger:
        _0x23e91f["abilName"] = "Ambush Attack";
        if ((_0x15b582 = _0x521331[joystickDirArrowAngle]))
          ((_0x111116 = _0x15b582["animalInfo"]()),
            (_0x23e91f["abilImg"] = "skins/" + _0x111116["skinName"] + ".png"));
        break;
      case ability_giraffeStomp:
        _0x23e91f["abilName"] = "Stomp";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_eagleAttack:
        _0x23e91f["abilName"] = "Fly with prey";
        _0x15b582 &&
          (_0x15b582["animalInfo"](),
          (_0x23e91f["abilImg"] =
            "skins/eagle/" + _0x15b582["animalSpecies"] + "/eagle.png"));
        break;
      case ability_fart:
        _0x23e91f["abilName"] = "Stink";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_pigeon:
      case ability_toucan:
        _0x23e91f["abilName"] = "HOLD\x20to\x20fly";
        if ((_0x15b582 = _0x521331[joystickDirArrowAngle]))
          ((_0x111116 = _0x15b582["animalInfo"]()),
            (_0x23e91f["abilImg"] = "skins/" + _0x111116["skinName"] + ".png"));
        break;
      case ability_macaw:
        _0x23e91f["abilName"] = "HOLD\x20to\x20fly\x0a&\x20Mimic\x20Animals";
        if ((_0x15b582 = _0x521331[joystickDirArrowAngle]))
          ((_0x111116 = _0x15b582["animalInfo"]()),
            (_0x23e91f["abilImg"] = "skins/" + _0x111116["skinName"] + ".png"));
        break;
      case ability_flamingo:
        _0x23e91f["abilName"] = "HOLD\x20in\x20water\x0a(find\x20food)";
        _0x23e91f["abilImg"] = "skins/flamingo/flamingo.png";
        break;
      case ability_woodpecker:
        _0x23e91f["abilName"] = "HOLD\x20to\x20Peck\x0a/\x20Fly";
        _0x23e91f["abilImg"] = "skins/woodpecker/woodpecker.png";
        break;
      case ability_peacock:
        _0x23e91f["abilName"] =
          "HOLD\x20to\x20Hypnotize\x0a/\x20Fly\x20from\x20hills";
        _0x23e91f["abilImg"] = "skins/peacock/peacock_ability.png";
        break;
      case ability_gazelle:
        _0x23e91f["abilName"] = "HOLD\x20to\x20Jump\x20High\x0a";
        _0x23e91f["abilImg"] = "skins/desert/gazelle/gazelle1.png";
        break;
      case ability_armadillo:
        _0x23e91f["abilName"] = "HOLD\x20to\x20ROLL";
        _0x23e91f["abilImg"] = "skins/desert/armadillo/armadillo1.png";
        break;
      case ability_meerkat:
        _0x23e91f["abilName"] = "HOLD to Dig";
        _0x23e91f["abilImg"] = "skins/desert/meerkat/meerkat1.png";
        break;
      case ability_desertChipmunk:
        _0x23e91f["abilName"] = "Spits Food!";
        _0x23e91f["abilImg"] = "skins/desert/chipmunk/chipmunk1.png";
        break;
      case ability_fennecFox:
        _0x23e91f["abilName"] = "Whine!";
        _0x23e91f["abilImg"] = "skins/desert/fennecfox/fennecfox1.png";
        break;
      case ability_cassowary:
        _0x23e91f["abilName"] = "Front Kick\n(HOLD to Charge)";
        _0x23e91f["abilImg"] = "skins/cassowary/cassowary1.png";
        break;
      case ability_phoenix:
        _0x23e91f["abilName"] = "Fire\x20Tornado";
        _0x23e91f["abilImg"] = "img/firetornado.png";
        break;
      case ability_landmonsterSpec:
        _0x23e91f["abilName"] = "Sink Hole";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_seamonsterSpec:
        _0x23e91f["abilName"] = "Giant Whirlpool";
        _0x23e91f["abilImg"] =
          "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png";
        break;
      case ability_headBang:
        _0x23e91f["abilName"] = "Knock In Air";
        _0x23e91f["abilImg"] = "skins/monsters/dinomonster/dinomonster.png";
        break;
      case ability_iceMonster:
        _0x23e91f["abilName"] = "Feeze\x20Prey";
        _0x23e91f["abilImg"] = "skins/monsters/icemonster/icemonster.png";
        break;
      default:
        ((_0x23e91f["abilName"] = "Ability"),
          (_0x23e91f["abilImg"] =
            "skins/" + infoForAnimalType(_0x41418b)["skinName"] + ".png"));
    }
    return _0x23e91f;
  },
  _0x2c2f26 = function (_0x4c0b9f, _0x4f3d08) {
    return Math["random"]() * (_0x4f3d08 - _0x4c0b9f) + _0x4c0b9f;
  },
  _0xd9f155 = function (_0x61ede, _0x21fb76) {
    return (
      Math["floor"](Math["random"]() * (_0x21fb76 - _0x61ede + 0x1)) + _0x61ede
    );
  },
  _0x40e298 = function (_0x941b7d) {
    _0x941b7d =
      (Math["trunc"](_0x941b7d) % 0x168) +
      (_0x941b7d - Math["trunc"](_0x941b7d));
    return 0x0 < _0x941b7d ? _0x941b7d : _0x941b7d + 0x168;
  },
  _0x376c3b = function (_0x392c64) {
    _0x392c64 = _0x392c64["split"](".");
    return (
      0x100 *
        (0x100 * (0x100 * +_0x392c64[0x0] + +_0x392c64[0x1]) +
          +_0x392c64[0x2]) +
      +_0x392c64[0x3]
    );
  },
  _0x29fb44 = function (_0x5cf93f) {
    for (
      var _0x402572 = _0x5cf93f % 0x100, _0x87e7af = 0x3;
      0x0 < _0x87e7af;
      _0x87e7af--
    )
      ((_0x5cf93f = Math["floor"](_0x5cf93f / 0x100)),
        (_0x402572 = (_0x5cf93f % 0x100) + "." + _0x402572));
    return _0x402572;
  },
  _0x3102cb = function (_0x3e91c2, _0x326428) {
    var _0x1e435f = _0x326428["split"]("?")[0x0],
      _0x462974,
      _0x215ded;
    _0x462974 =
      -0x1 !== _0x326428["indexOf"]("?") ? _0x326428["split"]("?")[0x1] : "";
    if ("" !== _0x462974) {
      _0x215ded = _0x462974["split"]("&");
      for (
        var _0x2aefd8 = _0x215ded["length"] - 0x1;
        0x0 <= _0x2aefd8;
        --_0x2aefd8
      )
        ((_0x462974 = _0x215ded[_0x2aefd8]["split"]("=")[0x0]),
          _0x462974 === _0x3e91c2 && _0x215ded["splice"](_0x2aefd8, 0x1));
      _0x1e435f = _0x1e435f + "?" + _0x215ded["join"]("&");
    }
    return _0x1e435f;
  },
  _0xe6f063 = function (_0x4a13d2) {
    return (0xb4 / Math["PI"]) * _0x4a13d2;
  },
  _0x52a3b5 = function (_0x32abfa) {
    return (Math["PI"] / 0xb4) * _0x32abfa;
  },
  _0x18394f = function (_0xa92a7, _0x7d8401, _0x4f62ea, _0x655da6) {
    return Math["atan2"](_0x655da6 - _0x7d8401, _0x4f62ea - _0xa92a7);
  },
  _0x54dc03 = function (_0x405a6e, _0x5beb37) {
    return 0x0 != (_0x405a6e >> _0x5beb37) % 0x2;
  },
  _0x4c92b9 = function (_0x372db1, _0x5c4fd0, _0x5e178c) {
    return _0x5e178c
      ? _0x372db1 | (0x1 << _0x5c4fd0)
      : _0x372db1 & ~(0x1 << _0x5c4fd0);
  },
  _0x3a8f7a = function (_0x5c0b00, _0x197004) {
    var _0x5ada8f = _0x40e298(_0xe6f063(_0x197004 - _0x5c0b00));
    0xb4 < _0x5ada8f && (_0x5ada8f -= 0x168);
    return _0x52a3b5(_0x5ada8f);
  },
  _0xa9d555 = function (_0x5872b1, _0x3da6b9, _0x436522) {
    return Math["min"](_0x436522, Math["max"](_0x3da6b9, _0x5872b1));
  },
  _0x56c2e7 = function (_0x35967d) {
    return unescape(encodeURIComponent(_0x35967d));
  },
  _0x1bb568 = function (_0x44a527) {
    return decodeURIComponent(escape(_0x44a527));
  },
  _0x19ed06 = function (_0x5f09ec, _0x20a4ad, _0x42e32a) {
    var _0x60ae30 = 1.2 * _0x5cf09b["measureText"]("M")["width"];
    _0x5f09ec = _0x5f09ec["split"]("\x0a");
    for (var _0x4cf4cd = 0x0; _0x4cf4cd < _0x5f09ec["length"]; ++_0x4cf4cd)
      (_0x5cf09b["fillText"](_0x5f09ec[_0x4cf4cd], _0x20a4ad, _0x42e32a),
        (_0x42e32a += _0x60ae30));
  },
  _0x380ae7 = function (_0x52fd2d) {
    var _0x256293 = parseInt(_0x52fd2d, 0xa),
      _0x345615 = Math["floor"](_0x256293 / 0xe10);
    _0x52fd2d = Math["floor"]((_0x256293 - 0xe10 * _0x345615) / 0x3c);
    _0x256293 = _0x256293 - 0xe10 * _0x345615 - 0x3c * _0x52fd2d;
    0xa > _0x256293 && (_0x256293 = "0" + _0x256293);
    return _0x52fd2d + ":" + _0x256293;
  },
  _0x5cf4cf = function (_0x1da8da) {
    return _0x1da8da["toString"]()["replace"](/\B(?=(\d{3})+(?!\d))/g, ",");
  },
  _0x4220a9 = function (_0x524cdf) {
    return _0x175e98(_0x524cdf);
  },
  _0x175e98 = function (_0x233b0f, _0x378248) {
    if (null === _0x233b0f) return null;
    if (0x0 === _0x233b0f) return "0";
    _0x378248 = !_0x378248 || 0x0 > _0x378248 ? 0x0 : _0x378248;
    var _0x3e18ff = _0x233b0f["toPrecision"](0x2)["split"]("e"),
      _0x3e18ff =
        0x1 === _0x3e18ff["length"]
          ? 0x0
          : Math["floor"](Math["min"](_0x3e18ff[0x1]["slice"](0x1), 0xe) / 0x3),
      _0x589f6d =
        0x1 > _0x3e18ff
          ? _0x233b0f["toFixed"](0x0 + _0x378248)
          : (_0x233b0f / Math["pow"](0xa, 0x3 * _0x3e18ff))["toFixed"](0x2);
    return (
      (0x0 > _0x589f6d ? _0x589f6d : Math["abs"](_0x589f6d)) +
      ["", "K", "M", "B", "T"][_0x3e18ff]
    );
  },
  _0x2da197 = function (_0x15d270, _0x1195d7, _0x18d5b3, _0x31be93) {
    _0x5cf09b["fillStyle"] = _0x31be93;
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      _0x15d270,
      _0x1195d7,
      Math["max"](0x0, _0x18d5b3),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
  },
  _0x1b8e27 = function (_0x162eee, _0x1ac933, _0x3f269c, _0x505dbc, _0x269eff) {
    _0x5cf09b["strokeStyle"] = _0x269eff;
    _0x5cf09b["lineWidth"] = _0x505dbc;
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      _0x162eee,
      _0x1ac933,
      Math["max"](0x0, _0x3f269c),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["stroke"]();
  },
  _0x1e0ff5 = function (_0x4abb6c, _0x189c7d, _0x2a750a, _0x5b160c) {
    return (
      _0x2a750a *
      Math["sin"](((_0x5b160c * Math["PI"]) / _0x189c7d) * _0x4abb6c)
    );
  },
  _0x232b3f = function (_0x320e90, _0x199813) {
    (_0xae7438 || _0x199813) && console["log"](_0x320e90);
  };
function _0x3d79c4(_0x2c3559) {
  var _0x8695f9 = new Date(null);
  _0x8695f9["setSeconds"](_0x2c3559);
  _0x2c3559 = _0x8695f9["getMinutes"]();
  var _0x8695f9 = _0x8695f9["getSeconds"](),
    _0x880332 = "";
  0x0 < _0x2c3559 && (_0x880332 = _0x2c3559 + "m\x20");
  0x0 < _0x8695f9 && (_0x880332 += _0x8695f9 + "s");
  return _0x880332;
}
function _0x2ad7b3(_0x3683a2, _0x26ea43) {
  var _0x2201bb = _0x3683a2["x"] - _0x26ea43["x"],
    _0xc82e7d = _0x3683a2["y"] - _0x26ea43["y"];
  return Math["sqrt"](_0x2201bb * _0x2201bb + _0xc82e7d * _0xc82e7d);
}
_0x75b278["prototype"] = {
  strokeW: 0x1,
  strokeColor: "#000000",
  multiLine: !0x1,
  _text: "",
  _color: "#000000",
  x: 0x0,
  y: 0x0,
  _fntSize: 0x10,
  _canvas: null,
  _ctx: null,
  _dirty: !0x1,
  renderScale: 1.5,
  _scale: 0x1,
  width: 0x0,
  height: 0x0,
  setColor: function (_0x4be3c6) {
    this["_color"] != _0x4be3c6 &&
      ((this["_color"] = _0x4be3c6), (this["_dirty"] = !0x0));
  },
  setFontSize: function (_0x70db00) {
    this["_fntSize"] != _0x70db00 &&
      ((this["_fntSize"] = _0x70db00), (this["_dirty"] = !0x0));
  },
  setText: function (_0x3f6dc7) {
    _0x3f6dc7 != this["_text"] &&
      ((this["_text"] = _0x3f6dc7), (this["_dirty"] = !0x0));
  },
  getRenderedCanvas: function () {
    null == this["_canvas"] &&
      ((this["_canvas"] = document["createElement"]("canvas")),
      (this["_ctx"] = this["_canvas"]["getContext"]("2d")));
    if (this["_dirty"]) {
      this["_dirty"] = !0x1;
      var _0x127fec = this["_canvas"],
        _0x11c90e = this["_ctx"],
        _0x3354dd = this["_text"],
        _0x232ca5 = this["_scale"],
        _0xf11085 = this["_fntSize"] * this["renderScale"],
        _0x1d12a4 = _0xf11085 + "px Arial";
      _0x11c90e["font"] = _0x1d12a4;
      var _0x35b4c0 = ~~(0.2 * _0xf11085);
      _0x11c90e["font"] = _0x1d12a4;
      if (this["multiLine"]) {
        for (
          var _0x159354 = 1.2 * _0x11c90e["measureText"]("M")["width"],
            _0x3354dd = _0x3354dd["split"]("\x0a"),
            _0x997015 = 0x0,
            _0x5ca732 = 0x0;
          _0x5ca732 < _0x3354dd["length"];
          ++_0x5ca732
        )
          _0x997015 = Math["max"](
            _0x997015,
            _0x11c90e["measureText"](_0x3354dd[_0x5ca732])["width"],
          );
        this["width"] = (_0x997015 + 0x6) * _0x232ca5;
        this["height"] =
          (_0x159354 * _0x3354dd["length"] + _0x35b4c0) * _0x232ca5;
        _0x127fec["width"] = this["width"];
        _0x127fec["height"] = this["height"];
        this["width"] /= this["renderScale"];
        this["height"] /= this["renderScale"];
        _0x11c90e["globalAlpha"] = 0x1;
        _0x11c90e["font"] = _0x1d12a4;
        0x0 < this["strokeW"] &&
          ((_0x11c90e["shadowOffsetX"] = this["strokeW"]),
          (_0x11c90e["shadowOffsetY"] = this["strokeW"]),
          (_0x11c90e["shadowColor"] = this["strokeColor"]));
        _0x11c90e["fillStyle"] = this["_color"];
        _0x11c90e["textAlign"] = "center";
        _0x127fec = 0x3 + _0x127fec["width"] / 0x2;
        _0xf11085 -= _0x35b4c0 / 0x2;
        for (_0x5ca732 = 0x0; _0x5ca732 < _0x3354dd["length"]; ++_0x5ca732)
          (_0x11c90e["fillText"](_0x3354dd[_0x5ca732], _0x127fec, _0xf11085),
            (_0xf11085 += _0x159354));
      } else
        ((this["width"] =
          (_0x11c90e["measureText"](_0x3354dd)["width"] + 0x6) * _0x232ca5),
          (this["height"] = (_0xf11085 + _0x35b4c0) * _0x232ca5),
          (_0x127fec["width"] = this["width"]),
          (_0x127fec["height"] = this["height"]),
          (this["width"] /= this["renderScale"]),
          (this["height"] /= this["renderScale"]),
          (_0x11c90e["globalAlpha"] = 0x1),
          (_0x11c90e["font"] = _0x1d12a4),
          0x0 < this["strokeW"] &&
            ((_0x11c90e["shadowOffsetX"] = this["strokeW"]),
            (_0x11c90e["shadowOffsetY"] = this["strokeW"]),
            (_0x11c90e["shadowColor"] = this["strokeColor"])),
          (_0x11c90e["fillStyle"] = this["_color"]),
          _0x11c90e["fillText"](_0x3354dd, 0x3, _0xf11085 - _0x35b4c0 / 0x2));
    }
    return this["_canvas"];
  },
  draw: function () {
    if (this["_text"]) {
      var _0x191262 = this["renderScale"],
        _0x30df03 = this["getRenderedCanvas"](),
        _0x25bf83 = _0x30df03["width"] / _0x191262,
        _0x191262 = _0x30df03["height"] / _0x191262;
      this["setPos"](_0x25bf83, _0x191262);
      _0x5cf09b["drawImage"](
        _0x30df03,
        this["x"] - _0x25bf83 / 0x2,
        this["y"] - _0x191262 / 0x2,
        _0x25bf83,
        _0x191262,
      );
    }
  },
  setPos: function (_0xafe57d, _0x3b348e) {},
};
function _0x75b278(_0x4b4226, _0x15b255) {
  _0x4b4226 && (this["_fntSize"] = _0x4b4226);
  _0x15b255 && (this["_color"] = _0x15b255);
}
window["CachedText"] = _0x75b278;
function _0x5a1a6f(
  _0x48b924,
  _0x16534f,
  _0x33dd34,
  _0x478678,
  _0x2e4de5,
  _0x3371ce,
  _0x519804,
  _0x3e91d4,
) {
  this["x"] = _0x48b924;
  this["y"] = _0x16534f;
  this["w"] = _0x33dd34;
  this["h"] = _0x478678;
  this["aniT"] = _0x2e4de5;
  this["species"] = _0x519804;
  this["subSpecies"] = _0x3e91d4;
  this["teamID"] = 0x0;
  this["buttonTXT"] = new _0x75b278(0xc, "white");
  this["buttonTXT"]["renderScale"] = 1.5;
  this["buttonTXT"]["multiLine"] = !0x0;
  this["buttonTXT"]["setText"](infoForAnimalType(_0x2e4de5)["aniName"]);
  this["isHighLighted"] = !0x1;
  this["biomeNum"] = _0x3371ce;
  _0x48b924 = _0x30ffd8["createGameObjOfOType"](cNum_rightClick, _0x2e4de5);
  _0x48b924["animalType"] = _0x2e4de5;
  _0x48b924["animalSpecies"] = this["species"];
  _0x48b924["animalSubSpecies"] = this["subSpecies"];
  _0x48b924["flag_isDevMode"] = _0x166f82;
  _0x48b924["lava"] = 0x64;
  this["buttonTXT"]["setText"](_0x48b924["animalInfo"]()["aniName"]);
  _0x48b924["x"] = _0x48b924["ox"] = _0x48b924["nx"] = 0x0;
  _0x48b924["y"] = _0x48b924["oy"] = _0x48b924["ny"] = 0x0;
  _0x48b924["rad"] = _0x48b924["oRad"] = _0x48b924["nRad"] = 0x1e;
  _0x48b924["alwaysPlainOutline"] = !0x0;
  this["drawnAniObj"] = _0x48b924;
  this["buttonScaleF"] = 0x1;
  this["testPosHitsButton"] = function (_0x4bb9ec, _0x550728) {
    return _0x4bb9ec < this["x"] - this["w"] / 0x2 ||
      _0x4bb9ec > this["x"] + this["w"] / 0x2
      ? !0x1
      : _0x550728 < this["y"] - this["w"] / 0x2 ||
          _0x550728 > this["y"] + this["w"] / 0x2
        ? !0x1
        : !0x0;
  };
  this["setPosAndSize"] = function (
    _0x5650b7,
    _0x5815a9,
    _0x1d8db2,
    _0xaf8c6e,
    _0x4c416b,
    _0x497f49,
  ) {
    this["w"] = _0x1d8db2;
    this["h"] = _0xaf8c6e;
    this["x"] = _0x5650b7 + _0x1d8db2 * (0.5 - _0x4c416b);
    this["y"] = _0x5815a9 + _0xaf8c6e * (0.5 - _0x497f49);
  };
  this["draw"] = function () {
    _0x5cf09b["save"]();
    _0x5cf09b["translate"](this["x"], this["y"]);
    _0x5cf09b["scale"](this["buttonScaleF"], this["buttonScaleF"]);
    var _0x48b924 = _0x5cf09b["globalAlpha"];
    _0x5cf09b["globalAlpha"] = 0.75 * _0x48b924;
    switch (this["biomeNum"]) {
      case 0x0:
        _0x5cf09b["fillStyle"] = "#26A73A";
        break;
      case 0x1:
        _0x5cf09b["fillStyle"] = "#1C91B8";
        break;
      case 0x2:
        _0x5cf09b["fillStyle"] = "#B2B2B2";
        break;
      case 0x3:
        _0x5cf09b["fillStyle"] = "#ff6000";
        break;
      case 0x4:
        _0x5cf09b["fillStyle"] = "#9F8641";
    }
    _0x5cf09b["fillRect"](
      0x0 - this["w"] / 0x2,
      0x0 - this["h"] / 0x2,
      this["w"],
      this["h"],
    );
    this["isHighLighted"] &&
      ((_0x5cf09b["fillStyle"] = "white"),
      (_0x5cf09b["globalAlpha"] = 0.2 * _0x48b924),
      _0x5cf09b["fillRect"](
        0x0 - this["w"] / 0x2,
        0x0 - this["h"] / 0x2,
        this["w"],
        this["h"],
      ));
    _0x5cf09b["globalAlpha"] = _0x48b924;
    this["drawnAniObj"]["nRad"] = this["drawnAniObj"]["rad"] =
      ((0.6 * _0x33dd34) / 0x2) * _0x35e2ae;
    _0x5cf09b["save"]();
    _0x5cf09b["scale"](0x2, 0x2);
    this["drawnAniObj"]["teamID"] = _0x4b6ae8;
    this["drawnAniObj"]["draw"]();
    _0x5cf09b["restore"]();
    this["buttonTXT"]["setFontSize"](0x17 * _0x35e2ae);
    this["buttonTXT"]["x"] = 0x0;
    this["buttonTXT"]["y"] = 0.375 * -this["h"];
    this["buttonTXT"]["draw"]();
    _0x5cf09b["restore"]();
  };
}
window["AniChoiceButton"] = _0x5a1a6f;
_0x5d49ec["prototype"] = {
  x: 0x0,
  y: 0x0,
  w: 0x0,
  h: 0x0,
  visible: !0x0,
  buttonTXT: null,
  pressed: !0x1,
  pressedTouchID: -0x1,
  touchEnabled: !0x0,
  testPosHitsButton: function (_0x4f7325, _0xceef72) {
    return _0x4f7325 < this["x"] - this["w"] / 0x2 ||
      _0x4f7325 > this["x"] + this["w"] / 0x2
      ? !0x1
      : _0xceef72 < this["y"] - this["w"] / 0x2 ||
          _0xceef72 > this["y"] + this["w"] / 0x2
        ? !0x1
        : !0x0;
  },
  setPosAndSize: function (
    _0x1e6edf,
    _0x48d5a6,
    _0x47f725,
    _0x2d6e10,
    _0x183ec7,
    _0x14b02d,
  ) {
    this["w"] = _0x47f725;
    this["h"] = _0x2d6e10;
    this["x"] = _0x1e6edf + _0x47f725 * (0.5 - _0x183ec7);
    this["y"] = _0x48d5a6 + _0x2d6e10 * (0.5 - _0x14b02d);
  },
  onButtonTouchStart: function () {},
  onButtonTouchEnd: function () {},
};
function _0x5d49ec(_0x425f6e) {
  this["buttonTXT"] = new _0x75b278(0xa, "white");
  this["buttonTXT"]["renderScale"] = 1.5;
  this["buttonTXT"]["setText"](_0x425f6e);
  this["draw"] = function () {
    this["visible"] &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = 0.2),
      (_0x5cf09b["fillStyle"] = this["pressed"] ? "white" : "#000000"),
      _0x5cf09b["fillRect"](
        this["x"] - this["w"] / 0x2,
        this["y"] - this["h"] / 0x2,
        this["w"],
        this["h"],
      ),
      (_0x5cf09b["globalAlpha"] = 0.2),
      this["buttonTXT"]["setFontSize"](0x19 * _0x35e2ae),
      (this["buttonTXT"]["x"] = this["x"]),
      (this["buttonTXT"]["y"] = this["y"]),
      this["buttonTXT"]["draw"](),
      _0x5cf09b["restore"]());
  };
}
window["TouchButton"] = _0x5d49ec;
var _0x4ab5fc = function () {
  this["buttonTXT"] = new _0x75b278(0xa, "white");
  this["buttonTXT"]["renderScale"] = 1.5;
  this["isMiniRechargeBut"] = !0x1;
  this["abil_Type"] = 0x0;
  this["abil_possible"] =
    this["abil_usable"] =
    this["abil_recharging"] =
    this["abil_active"] =
      !0x1;
  this["abil_avilableA"] =
    this["abil_rechargeBarA"] =
    this["abil_rechargeTotalT"] =
    this["abil_rechargeEndT"] =
      0x0;
  this["draw"] = function () {
    if (
      this["visible"] &&
      ((this["abil_rechargeBarA"] +=
        0.1 *
        ((this["abil_recharging"] ? 0x1 : 0x0) - this["abil_rechargeBarA"])),
      (this["abil_avilableA"] +=
        0.1 *
        ((this["abil_usable"] || this["abil_active"] ? 0x1 : 0.2) -
          this["abil_avilableA"])),
      this["isMiniRechargeBut"] && (this["h"] = 0.6 * this["w"]),
      this["abil_possible"])
    ) {
      _0x5cf09b["save"]();
      this["isMiniRechargeBut"]
        ? ((this["h"] = 0.8 * this["w"]),
          _0x5cf09b["translate"](this["x"], this["y"] + 0.36 * this["h"]),
          _0x5cf09b["scale"](0.65, 0.65))
        : _0x5cf09b["translate"](this["x"], this["y"]);
      var _0x3fc2b6 = 0.2 * this["abil_avilableA"],
        _0x58f0c8 = this["pressed"] || _0x5d4c99 ? "#CECECE" : "#000000";
      this["abil_active"] &&
        ((_0x58f0c8 = col_edibleOutline), (_0x3fc2b6 = 0.7));
      _0x5cf09b["fillStyle"] = _0x58f0c8;
      _0x5cf09b["globalAlpha"] = 0x1 * _0x3fc2b6;
      _0x5cf09b["fillRect"](
        0x0 - this["w"] / 0x2,
        0x0 - this["h"] / 0x2,
        this["w"],
        this["h"],
      );
      _0x3fc2b6 = _0x30ffd8["createGameObjOfOType"](cNum_rightClick, _0x41418b);
      _0x3fc2b6["animalType"] = _0x41418b;
      _0x3fc2b6["animalSpecies"] = joystickDirArrowAngle_nDelta;
      _0x3fc2b6["animalSubSpecies"] = joystickDistF;
      _0x3fc2b6 =
        _0x3fc2b6 && this["abil_Type"] != ability_dive
          ? _0x3fc2b6["getAbilityInfo"](this["abil_Type"])
          : infoForAbilityT(this["abil_Type"]);
      if (
        this["abil_Type"] == ability_fireShoot ||
        this["abil_Type"] == ability_fireShoot2 ||
        this["abil_Type"] == ability_kingDragonFirestream
      ) {
        if (
          (_0x58f0c8 = _0x16cb24(
            "img/fireball/" + (Math["trunc"](_0x2d5a16 / 0x78) % 0x5) + ".png",
          ))
        ) {
          var _0x42bc8d = 0.4 * this["w"],
            _0x2bc7ad = 0x0;
          _0x521331[joystickDirArrowAngle] &&
            (_0x2bc7ad = _0x1e0ff5(
              (_0x2d5a16 - _0x521331[joystickDirArrowAngle]["spawnTime"]) /
                0x3e8,
              0x1,
              0xa,
              0x2,
            ));
          _0x5cf09b["globalAlpha"] = 0x1 * this["abil_avilableA"];
          _0x5cf09b["drawImage"](
            _0x58f0c8,
            -_0x42bc8d,
            0.85 * -_0x42bc8d - _0x2bc7ad,
            0x2 * _0x42bc8d,
            0x2 * _0x42bc8d + _0x2bc7ad,
          );
        }
      } else if (
        ((_0x58f0c8 = _0x3fc2b6["abilImg"]),
        (_0x42bc8d = _0x521331[joystickDirArrowAngle]),
        !_0x42bc8d ||
          (_0x42bc8d["animalType"] != a_phoenix &&
            _0x42bc8d["animalType"] != a_landMonster) ||
          this["abil_Type"] != ability_dive ||
          (_0x58f0c8 = "img/ability_dive_lava.png"),
        (_0x58f0c8 = _0x16cb24(_0x58f0c8)))
      )
        ((_0x42bc8d = 0.4 * this["w"]),
          (_0x5cf09b["globalAlpha"] = 0x1 * this["abil_avilableA"]),
          _0x5cf09b["drawImage"](
            _0x58f0c8,
            -_0x42bc8d,
            0.85 * -_0x42bc8d,
            0x2 * _0x42bc8d,
            0x2 * _0x42bc8d,
          ));
      this["buttonTXT"]["setText"](_0x3fc2b6["abilName"]);
      this["buttonTXT"]["multiLine"] = !0x0;
      this["buttonTXT"]["setFontSize"](0x19 * _0x35e2ae);
      this["buttonTXT"]["x"] = 0x0;
      this["buttonTXT"]["y"] = 0.35 * -this["w"];
      this["buttonTXT"]["draw"]();
      _0x3fc2b6 = Math["max"](0x0, this["abil_rechargeEndT"] - _0x2d5a16);
      this["abil_rechargeBarA"] +=
        0.1 *
        ((this["abil_recharging"] ? 0x1 : 0x0) - this["abil_rechargeBarA"]);
      0.01 < this["abil_rechargeBarA"] &&
        ((_0x5cf09b["globalAlpha"] = 0.35 * this["abil_rechargeBarA"]),
        (_0x5cf09b["fillStyle"] = "#000000"),
        (_0x58f0c8 = 0.8 * this["w"]),
        (_0x42bc8d = 0.5 * this["h"]),
        _0x5cf09b["fillRect"](
          0x0 - _0x58f0c8 / 0x2,
          0x0 - _0x42bc8d / 0x2,
          _0x58f0c8,
          _0x42bc8d,
        ),
        (_0x5cf09b["globalAlpha"] = 0x1 * this["abil_rechargeBarA"]),
        (_0x5cf09b["fillStyle"] = "#F3C553"),
        _0x5cf09b["fillRect"](
          0x0 - _0x58f0c8 / 0x2,
          0x0 - _0x42bc8d / 0x2,
          (_0x3fc2b6 / this["abil_rechargeTotalT"]) * _0x58f0c8,
          _0x42bc8d,
        ));
      _0x5cf09b["restore"]();
    }
  };
};
_0x4ab5fc["prototype"] = Object["create"](_0x5d49ec["prototype"]);
window["AbilityButton"] = _0x4ab5fc;
var MsgFirstConnect = 0x1,
  MsgRequestJoinAGame = 0x2,
  MsgNewGameRoom = 0x3,
  MsgWorldUpdate = 0x4,
  MsgMousePos = 0x5,
  MsgPlayerAliveInGame = 0x6,
  MsgStartSpeedBoost = 0x7,
  MsgGameScoreUpdate = 0x8,
  MsgLeaveGame = 0x9,
  MsgServerStatsUpdate = 0xa,
  MsgPowerupEffectOnPlayer = 0xc,
  MsgPlayerLeftRoom = 0xd,
  MsgYouDied = 0xe,
  MsgCreateNewAccount = 0xf,
  MsgClientPopupMsg = 0x10,
  MsgClientResize = 0x11,
  MsgYourAnimalChanged = 0x12,
  MsgChat = 0x13,
  MsgRightClick = 0x14,
  MsgLeftClick = 0x15,
  MsgGeneratePartyKey = 0x16,
  MsgPersonalGameEvent = 0x17,
  MsgGameSelectAnimal = 0x18,
  MsgPlayerAbility = 0x19,
  MsgControlsUpgrade = 0x1a,
  MsgControlsDowngrade = 0x1b,
  MsgControlsWatershoot = 0x1c,
  MsgKey_E = 0x1d,
  MsgKey_D = 0x1e,
  MsgPing = 0xff,
  _0x5494ed = 0x32,
  Msg_teamMode = 0x33,
  Msg_1v1Mode_invitePlayer = 0x34,
  Msg_1v1Mode_RequestAction = 0x35,
  Msg_1v1Mode_YouWon = 0x36,
  Msg_1v1Mode_topperInfo = 0x37,
  Msg_spectateMode = 0x38,
  Msg_customScreenTextFont = 0x3a,
  Msg_customInterface = 0x3b,
  Msg_zoom = 0x3c;
function _0x23644d(_0x462d10) {
  _0x462d10 = _0x462d10["split"]("+")["join"]("\x20");
  for (
    var _0x4e6ece = {}, _0x128d04, _0x5054a2 = /[?&]?([^=]+)=([^&]*)/g;
    (_0x128d04 = _0x5054a2["exec"](_0x462d10));
  )
    _0x4e6ece[decodeURIComponent(_0x128d04[0x1])] = decodeURIComponent(
      _0x128d04[0x2],
    );
  return _0x4e6ece;
}
var _0x510407 = _0x23644d(document["location"]["search"]),
  _0x21d4bb = 0x0 < _0x510407["mobileios"],
  _0x5be99f = 0x0 < _0x510407["mobileAndroid"],
  _0x5a4c2f = _0x21d4bb || _0x5be99f,
  _0x337a6d = 0x0 < _0x510407["videoson"],
  lerpI = 0.175,
  col_gameBg = "#3FBA54",
  col_snowcolor = "#f7f7f7",
  col_outline_land = "#09992F",
  col_outline_ocean = "#007ec0",
  col_outline_arctic = "grey",
  col_bg3 = "#09992F",
  col_air = "#8CCEF4",
  col_wat1 = "#4E66E4",
  col_lava = "#ff6000",
  col_wat2 = "#4854a2",
  _0xa0ba75 = col_wat2,
  col_ocean_sand = "#bfaf43",
  col_outline_desert = "#a59215",
  col_desert_hill = "#d6c348",
  col_desert = "#c8b745",
  col_food1 = "#F35F53",
  col_food2 = "#CF6259",
  col_plankton1 = "#FF911E",
  col_plankton2 = "#C67019",
  col_dangerOutline = "#EF3C31",
  col_edibleOutline = "#4AE05E",
  col_rockHill = "#8C9688",
  col_rockHill_desert = "#878053",
  col_sweat = "#328ca2",
  col_rgba_sweat = "rgba(50,140,162,0.5)",
  col_energy = "#ff884c",
  col_oasis = "#007fa9",
  col_quickSand = "#b0a13b",
  _0x304b44 = !0x0,
  _0xcb14b = !0x0,
  _0x1651d0 = !0x0,
  _0x4d8db1 = !0x0,
  _0x5a6401 = !0x0,
  _0x31338c = !0x0,
  _0xf59bda = function (_0x5edbe9) {
    switch (_0x5edbe9) {
      case _0x355260:
        return col_outline_ocean;
      case _0xa8cadc:
        return col_outline_arctic;
      case _0x1beb27:
        return col_outline_desert;
      default:
      case _0x54cb8e:
        return col_outline_land;
    }
  },
  _0x1d2ff1 = [],
  _0x54cb8e = 0x0,
  _0x355260 = 0x1,
  _0xa8cadc = 0x2,
  _0x56cddc = 0x3,
  _0x1beb27 = 0x4,
  _0x2d5a16 = +new Date(),
  _0x5802ee = +new Date(),
  _0x4b6ae8 = 0x0,
  _0x23de42 = !0x1,
  _0x298f00 = 0x0,
  _0x331e88 = null,
  _0x253b0c = !0x1,
  _0x20fb1d = !0x1,
  _0x169ab7 = !0x1,
  _0x1dbc33 = !0x1,
  _0x13f334 = null,
  _0x17b398 = 0x0,
  _0x4cc309 = 0x0,
  _0x5dae21 = 0x0,
  _0x379749 = 0x0,
  _0x3887ab = 0x0,
  _0x1b00f0 = 0x0,
  _0x2c0613 = [],
  _0xeda7ab = !0x1,
  _0x33043d = 0x0,
  _0xa81c59 = null,
  _0x7175e6 = !0x1,
  _0x449502 = 0x0,
  _0x166f82 = !0x1,
  _0x15b10d = !0x1,
  _0x47658d = document["getElementById"]("gCanvas"),
  _0x123ed2 = null,
  _0x1b94af = null,
  _0x22f590 = 0x0,
  _0x348f74 = 0x0,
  _0x5cf09b = _0x47658d["getContext"]("2d");
_0x5cf09b["shadowColor"] = "black";
var _0x34cad5 = !0x1,
  _0xde5f68 = Math["min"](window["devicePixelRatio"], 0x2),
  _0x284cb6 = 0x1 == ("ontouchstart" in window || navigator["maxTouchPoints"]),
  _0xd441a5 = {},
  _0x53ccfe = function (_0x137db0) {
    if (!_0xd441a5["hasOwnProperty"](_0x137db0) && !_0x5696c7) {
      var _0xb662fc = new Audio(_0x137db0);
      _0xd441a5[_0x137db0] = _0xb662fc;
      _0xb662fc["volume"] = 0.7;
      _0xb662fc["muted"] = _0x5696c7;
    }
    return _0xd441a5[_0x137db0];
  },
  _0x46b83e = null,
  currentMusicUrl = "",
  gameMusicURL = "audio/music_game.mp3",
  _0x2cf446 = function (_0x55ce2d) {
    _0x46b83e && (_0x46b83e["pause"](), (_0x46b83e["currentTime"] = 0x0));
    currentMusicUrl = _0x55ce2d;
    if (!_0x5696c7) {
      console["log"]("changed music to " + _0x55ce2d);
      _0x46b83e = _0x53ccfe(_0x55ce2d, !0x0);
      try {
        _0x46b83e["play"]();
      } catch (_0x366d46) {}
    }
  },
  _0x5eae3e = function () {
    var _0x1ed9fd = document["getElementById"]("button_mute_img");
    if (_0x1ed9fd) {
      _0x1ed9fd["src"] = _0x5696c7 ? "img/sound_off.png" : "img/sound_on.png";
      for (var _0x2eefd1 in _0xd441a5)
        _0xd441a5["hasOwnProperty"](_0x2eefd1) &&
          (_0xd441a5[_0x2eefd1]["muted"] = _0x5696c7);
      !_0x5696c7 &&
        currentMusicUrl &&
        null == _0x46b83e &&
        _0x2cf446(currentMusicUrl);
    }
  },
  _0x101836 = !0x1,
  _0x4e0107 = (camzoom_n = 2.7),
  _0x4e0107 = 0x1,
  _0x3faffa = 0x0,
  _0x5f34db = 0x0,
  _0x2ce30f = 0x0,
  _0x3a13ca = 0x0,
  _0x42a325 = 0x0,
  _0x1d1e5b = 0x0,
  _0x35e2ae = 0x1,
  _0xac9da4 = 0x0,
  _0x538611 = 0x0,
  _0x143834 = 0x0,
  _0x2e4299 = 0x0,
  _0x24f5de = 0x0,
  _0x593638 = 0x0,
  _0x2cf167 = !0x1,
  _0x5d4c99 = !0x1,
  _0xfb08b = 0x0,
  _0x4b09d5 = 0x0,
  _0x20d9a4 = 0x0,
  _0x1513cb = 0x0,
  _0x46c39b = 0x0,
  _0x5b4204 = 0x1,
  _0x53a299 = 0x3,
  _0x171041 = 0x4,
  _0x12197f = 0x5,
  _0x5b6c49 = _0x46c39b,
  _0x32a5a6 = 0x0,
  _0x9e0657 = {},
  _0x16cb24 = function (_0x14fc33, _0x3d3515) {
    _0x9e0657["hasOwnProperty"](_0x14fc33) ||
      ((_0x9e0657[_0x14fc33] = new Image()),
      (_0x9e0657[_0x14fc33]["src"] =
        _0x14fc33 + ("?v=" + _0x1093a9 + (_0x1e8282 ? "." + _0x3bc8fe : ""))),
      void 0x0 != _0x3d3515 &&
        _0x9e0657[_0x14fc33]["addEventListener"]("load", _0x3d3515));
    return 0x0 != _0x9e0657[_0x14fc33]["width"] &&
      _0x9e0657[_0x14fc33]["complete"]
      ? _0x9e0657[_0x14fc33]
      : null;
  },
  _0x4c662f = 0x64,
  _0x5d65cd = Array["apply"](null, Array(0x32))["map"](
    Number["prototype"]["valueOf"],
    0x0,
  ),
  _0x2b885d = Array["apply"](null, Array(0x32))["map"](
    Number["prototype"]["valueOf"],
    0x0,
  ),
  _0x1eed9e = Array["apply"](null, Array(0x32))["map"](
    Number["prototype"]["valueOf"],
    0x0,
  ),
  _0x1915ad = Array["apply"](null, Array(0x32))["map"](
    Number["prototype"]["valueOf"],
    0x0,
  ),
  _0x2b0ea8 = !0x1,
  _0x346444 = [],
  _0x521331 = {},
  _0x48cc20 = [],
  _0x45a35 = !0x1,
  _0x517a9a = 0x0,
  _0xdeb85e = 0x1,
  _0x123075 = !0x1,
  _0x1acbac = 0x0,
  _0x81d3ce = 0x1,
  _0x56681e = !0x1,
  _0x4a6ed7 = +new Date(),
  _0x3357cb = !0x1,
  _0x300d10 = !0x1,
  _0x525408 = !0x1,
  _0x1a1b0d = !0x1,
  _0x5d0708 = !0x1,
  _0x551c84 = !0x1,
  _0x5696c7 = !0x1,
  _0x4d0774 = !0x1;
function _0x171f08(_0x10e0f5, _0x53151d, _0x29997d) {
  var _0x404bd6 = document["getElementById"]("optionsContainer"),
    _0x2f6694 = document["createElement"]("label");
  _0x2f6694["innerHTML"] =
    "<input\x20type=\x27checkbox\x27\x20id=\x27" +
    _0x10e0f5 +
    "'><span style='color: " +
    _0x29997d +
    ";''>" +
    _0x53151d +
    "</span>";
  _0x404bd6["appendChild"](_0x2f6694);
}
_0x171f08("options_noImages", "No Animal images  ", "black");
_0x171f08("options_noNames", "No\x20Names\x20&\x20Chat\x20\x20", "black");
_0x171f08("options_lowGraphics", "Use\x20Low\x20graphics\x20", "black");
_0x284cb6 &&
  (_0x171f08("options_noJoystick", "No Joystick", "#194614"),
  _0x171f08("options_leftHanded", "LEFT-handed Joystick", "#194614"));
_0x171f08("options_noXpPopup", "Don't show +XP popups", "black");
if (window["localStorage"]) {
  var _0x300d10 =
      0x0 < window["localStorage"]["getItem"]("options_noNames") + 0x0,
    _0x396a31 = document["getElementById"]("options_noNames");
  _0x396a31 && (_0x396a31["checked"] = _0x300d10);
  _0x3357cb = 0x0 < window["localStorage"]["getItem"]("options_noImages") + 0x0;
  if ((_0x396a31 = document["getElementById"]("options_noImages")))
    _0x396a31["checked"] = _0x3357cb;
  _0x525408 =
    0x0 < window["localStorage"]["getItem"]("options_lowGraphics") + 0x0;
  if ((_0x396a31 = document["getElementById"]("options_lowGraphics")))
    _0x396a31["checked"] = _0x525408;
  _0x1a1b0d =
    0x0 < window["localStorage"]["getItem"]("options_noJoystick") + 0x0;
  if ((_0x396a31 = document["getElementById"]("options_noJoystick")))
    _0x396a31["checked"] = _0x1a1b0d;
  _0x5d0708 =
    0x0 < window["localStorage"]["getItem"]("options_leftHanded") + 0x0;
  if ((_0x396a31 = document["getElementById"]("options_leftHanded")))
    _0x396a31["checked"] = _0x5d0708;
  _0x551c84 =
    0x0 < window["localStorage"]["getItem"]("options_noXpPopup") + 0x0;
  if ((_0x396a31 = document["getElementById"]("options_noXpPopup")))
    _0x396a31["checked"] = _0x551c84;
  _0x5696c7 = 0x0 < window["localStorage"]["getItem"]("options_muted") + 0x0;
  _0x5eae3e();
}
var _0x2c775f = document["getElementById"]("button_mute");
_0x2c775f &&
  (_0x2c775f["onclick"] = function () {
    _0x5696c7 = !_0x5696c7;
    _0x5eae3e();
    try {
      window["localStorage"]["setItem"]("options_muted", _0x5696c7 ? 0x1 : 0x0);
    } catch (_0x588237) {}
  });
document["getElementById"]("settingsButton")["onclick"] = function () {
  _0x4163eb();
};
function _0x4163eb() {
  var _0x32c04f = document["getElementById"]("optionsDiv"),
    _0x10bcf9 = "block" == _0x32c04f["style"]["display"];
  _0x10bcf9 || _0x5283c6();
  _0x32c04f["style"]["display"] = _0x10bcf9 ? "none" : "block";
  if ((_0x32c04f = _0x53ccfe("audio/click.mp3")))
    try {
      _0x32c04f["play"]();
    } catch (_0x2772f4) {}
}
document["getElementById"]("closeBut")["onclick"] = function () {
  _0x28f655();
};
function _0x28f655() {
  var _0x36d578 = document["getElementById"]("optionsDiv");
  _0x36d578["style"]["display"] =
    "block" == _0x36d578["style"]["display"] ? "none" : "block";
  if ((_0x36d578 = _0x53ccfe("audio/click.mp3")))
    try {
      _0x36d578["play"]();
    } catch (_0xd0c3af) {}
}
if ((_0x2c775f = document["getElementById"]("options_noImages")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x3357cb = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_noImages",
          _0x3357cb ? 0x1 : 0x0,
        );
      } catch (_0x445205) {}
    }
  };
if ((_0x2c775f = document["getElementById"]("options_noNames")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x300d10 = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_noNames",
          _0x300d10 ? 0x1 : 0x0,
        );
      } catch (_0x1386eb) {}
    }
  };
if ((_0x2c775f = document["getElementById"]("options_lowGraphics")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x525408 = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_lowGraphics",
          _0x525408 ? 0x1 : 0x0,
        );
      } catch (_0x36ce83) {}
      _0x52f588();
    }
  };
if ((_0x2c775f = document["getElementById"]("options_noJoystick")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x1a1b0d = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_noJoystick",
          _0x1a1b0d ? 0x1 : 0x0,
        );
      } catch (_0x4003ad) {}
      _0x52f588();
    }
  };
if ((_0x2c775f = document["getElementById"]("options_leftHanded")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x5d0708 = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_leftHanded",
          _0x5d0708 ? 0x1 : 0x0,
        );
      } catch (_0x21f0d8) {}
      _0x52f588();
      console["log"](
        "options_leftHanded: saved as " +
          window["localStorage"]["getItem"]("options_leftHanded"),
      );
    }
  };
if ((_0x2c775f = document["getElementById"]("options_noXpPopup")))
  _0x2c775f["onchange"] = function () {
    if (window["localStorage"]) {
      _0x551c84 = this["checked"];
      try {
        window["localStorage"]["setItem"](
          "options_noXpPopup",
          _0x551c84 ? 0x1 : 0x0,
        );
      } catch (_0x2002b0) {}
      _0x52f588();
    }
  };
var joystickStartX = 0x0,
  joystickStartY = 0x0,
  _0x874920 = +new Date(),
  _0x2435b2 = "... fps",
  _0x2eb704 = +new Date(),
  joystickTipX = 0x0,
  joystickTipY = 0x0,
  plOnlineStr = "...",
  joystickA = 0x0,
  joystickDirArrowAngle = 0x0,
  _0x41418b = a_mouse,
  joystickDirArrowAngle_nDelta = 0x0,
  joystickDistF = 0x0,
  _0x8723f2 = !0x1,
  _0x519229 = !0x1,
  _0x2ee6b1 = !0x1,
  _0x175c21 = !0x1,
  _0x17888a = +new Date(),
  _0x5c6721 = !0x1,
  _0x30e93b = !0x1,
  joystickDistF_n = 0x0,
  _0x3b84a9 = (waterBarPerc_n = 0x64),
  _0x18aad = (xp = xpPer = 0x0),
  _0x454a72 = (infectionBarPerc_n = 0x64),
  _0x5275e7 = new _0x75b278(0x10, "white"),
  _0x177867 = new _0x75b278(0x10, "white"),
  _0x7a6a08 = new _0x75b278(0x10, "white"),
  _0x1a6044 = new _0x75b278(0xa, "white"),
  _0x30249e = new _0x75b278(0x10, "white");
_0x30249e["multiLine"] = !0x0;
_0x30249e["renderScale"] = 0x1;
_0x1a6044["renderScale"] = 0x1;
var _0x1a849a = !0x1,
  _0x248767 = 0x0,
  _0x5bb5f8 = 0x0,
  _0x279dee = "",
  _0x32c085 = [],
  _0x4b060d = new _0x4ab5fc();
_0x4b060d["onButtonTouchStart"] = function () {
  _0x57c272(o_animal, !0x0);
};
_0x4b060d["onButtonTouchEnd"] = function () {
  _0x57c272(o_animal, !0x1);
  _0x48df68["pressed"] &&
    -0x1 == _0x48df68["pressedTouchID"] &&
    ((_0x48df68["pressed"] = !0x1), _0x57c272(_0x2a6d89, !0x1));
};
_0x32c085["push"](_0x4b060d);
var _0x426a49 = new _0x4ab5fc();
_0x426a49["isMiniRechargeBut"] = !0x0;
_0x426a49["touchEnabled"] = !0x1;
_0x32c085["push"](_0x426a49);
var _0x48df68 = new _0x5d49ec("HOLD TO RUN");
_0x48df68["onButtonTouchStart"] = function () {
  _0x57c272(_0x2a6d89, !0x0);
};
_0x48df68["onButtonTouchEnd"] = function () {
  _0x57c272(_0x2a6d89, !0x1);
};
_0x32c085["push"](_0x48df68);
var _0x12ec0f = new _0x5d49ec("CHAT");
_0x12ec0f["onButtonTouchStart"] = function () {
  _0x5b3e75();
};
_0x32c085["push"](_0x12ec0f);
var _0x2e9655 = new _0x5d49ec("S");
_0x2e9655["onButtonTouchStart"] = function () {
  _0x57c272(_0x3e9f1d, !0x0);
};
_0x32c085["push"](_0x2e9655);
var _0x2a830b = new _0x5d49ec("DOWNв†“");
_0x2a830b["onButtonTouchStart"] = function () {
  _0x57c272(o_waterSpot, !0x0);
};
_0x32c085["push"](_0x2a830b);
var _0x1eb484 = !0x1,
  joysickTouchID = -0x1,
  _0x47eaf5 = 0x0,
  _0x34fd05 = 0x0,
  _0x399d15 = 0x0,
  _0x5cb0bb = 0x0,
  joystickRad = 0x32,
  _0x948b0 = 0x0,
  _0x1539a6 = 0x0,
  _0x2d68cf = 0x0,
  _0x59352c = 0x0,
  _0x2d04c7 = 0x0,
  _0x5802ee = +Date["now"](),
  _0x33e14a = null;
_0x26a788["wave"] = 0x1;
_0x26a788["halfWave"] = 0x2;
_0x26a788["arc"] = 0x3;
_0x26a788["quad"] = 0x4;
_0x26a788["bow"] = 0x5;
_0x26a788["bounce"] = 0x6;
_0x26a788["elastic"] = 0x7;
_0x26a788["bounceEaseOut"] = 0x8;
_0x26a788["bounceEaseInOut"] = 0x9;
function _0x26a788(_0x1a874d, _0x3d716f, _0x3cf115, _0x4fc872) {
  this["forObj"] = _0x1a874d;
  this["duration"] = _0x3d716f;
  this["animation"] = _0x3cf115;
  this["startTime"] = null;
  this["frame"] = 0x0;
  this["frameRate"] = 0x3e8;
  this["timePassed"] = 0x0;
  this["stopWhenDurationPassed"] = this["generate"] = !0x0;
  this["accelerateEnd"] = this["state"] = 0x0;
  this["hasStopped"] = !0x1;
  this["img"] = null;
  this["vars"] = _0x4fc872;
  this["loop"] = this["keepLastFrame"] = !0x1;
  this["setImage"] = function (_0x1c648e) {
    this["img"] = _0x16cb24(_0x1c648e);
  };
  this["run"] = function () {
    null == this["startTime"] && (this["startTime"] = _0x2d5a16);
    if (
      null != this["startTime"] &&
      (0x2 != this["state"] ||
        this["hasStopped"] ||
        ((this["hasStopped"] = !0x0), this["onStop"]()),
      this["hasStopped"] ||
        (this["calcTimePassed"](),
        this["generateFrame"](),
        this["onFrameEntered"](this["frame"]),
        this["timePassed"] >= this["duration"] &&
          this["stopWhenDurationPassed"] &&
          (this["state"] = 0x2)),
      this["hasStopped"])
    ) {
      if (this["keepLastFrame"]) this["onFrameEntered"](this["frame"]);
      this["loop"] && this["reset"]();
    }
  };
  this["reset"] = function () {
    this["timestamp"] = null;
    this["hasStopped"] = !0x1;
    this["state"] = 0x0;
  };
  this["generateFrame"] = function () {
    if (this["generate"])
      switch (((this["state"] = 0x1), this["animation"])) {
        case _0x26a788["wave"]:
          this["frame"] = this["wave"](this["timePassed"]);
          break;
        case _0x26a788["halfWave"]:
          this["frame"] = this["halfWave"](this["timePassed"]);
          break;
        case _0x26a788["arc"]:
          this["frame"] = this["arc"](this["timePassed"]);
          break;
        case _0x26a788["quad"]:
          this["frame"] = this["quad"](this["timePassed"]);
          break;
        case _0x26a788["bow"]:
          void 0x0 == this["vars"] &&
            (this["vars"] = {
              v1: 0x1,
            });
          this["frame"] = this["bow"](this["timePassed"]);
          break;
        case _0x26a788["bounce"]:
          this["frame"] = this["bounce"](this["timePassed"]);
          break;
        case _0x26a788["elastic"]:
          void 0x0 == this["vars"] &&
            (this["vars"] = {
              v1: 0x1,
            });
          this["frame"] = this["elastic"](this["timePassed"]);
          break;
        case _0x26a788["bounceEaseOut"]:
          this["frame"] = this["bounceEaseOut"](this["timePassed"]);
          break;
        case _0x26a788["bounceEaseInOut"]:
          this["frame"] = this["bounceEaseInOut"](this["timePassed"]);
      }
  };
  this["timing"] = function (_0x33ec1d) {
    return _0x33ec1d;
  };
  this["halfWave"] = function (_0x3f2a26) {
    return (
      0x1 * Math["sin"](((0.5 * Math["PI"]) / this["duration"]) * _0x3f2a26)
    );
  };
  this["wave"] = function (_0xb1560b) {
    return (
      0x1 * Math["sin"](((0x1 * Math["PI"]) / this["duration"]) * _0xb1560b)
    );
  };
  this["arc"] = function (_0x517cc6) {
    return 0x1 - Math["sin"](Math["acos"](_0x517cc6));
  };
  this["quad"] = function (_0x3d8edf) {
    return Math["pow"](_0x3d8edf, 0x2);
  };
  this["bow"] = function (_0x5140d7) {
    var _0x3d716f = this["vars"]["v1"];
    return (
      Math["pow"](_0x5140d7, 0x2) * ((_0x3d716f + 0x1) * _0x5140d7 - _0x3d716f)
    );
  };
  this["bounce"] = function (_0x399f88) {
    for (
      var _0x3d716f = 0x0, _0x3cf115 = 0x1;
      ;
      _0x3d716f += _0x3cf115, _0x3cf115 /= 0x2
    )
      if (_0x399f88 >= (0x7 - 0x4 * _0x3d716f) / 0xb)
        return (
          -Math["pow"]((0xb - 0x6 * _0x3d716f - 0xb * _0x399f88) / 0x4, 0x2) +
          Math["pow"](_0x3cf115, 0x2)
        );
  };
  this["elastic"] = function (_0xdd80e6) {
    return (
      Math["pow"](0x2, 0xa * (_0xdd80e6 - 0x1)) *
      Math["cos"](((0x14 * Math["PI"] * this["vars"]["v1"]) / 0x3) * _0xdd80e6)
    );
  };
  this["bounceEaseOut"] = function (_0x3b549e) {
    return 0x1 - this["bounce"](0x1 - _0x3b549e);
  };
  this["bounceEaseInOut"] = function (_0x26dee8) {
    return 0.5 > _0x26dee8
      ? this["bounce"](0x2 * _0x26dee8) / 0x2
      : (0x2 - this["bounce"](0x2 * (0x1 - _0x26dee8))) / 0x2;
  };
  this["calcTimePassed"] = function () {
    this["timePassed"] = (_0x2d5a16 - this["startTime"]) / this["frameRate"];
  };
  this["onFrameEntered"] = function (_0x4434d3) {};
  this["onStop"] = function () {};
}
var _0x56e79e = 0x0,
  _0x6bc731 = !0x1;
if (!_0x5a4c2f) {
  var _0x425c44 = document["createElement"]("div");
  _0x425c44["innerHTML"] = "&nbsp;";
  _0x425c44["className"] = "adsbox";
  document["body"]["appendChild"](_0x425c44);
  window["setTimeout"](function () {
    0x0 === _0x425c44["offsetHeight"] &&
      (console["log"]("@@@@@@@@@@ is is blocked"), (_0x6bc731 = !0x0));
    _0x425c44["remove"]();
    console["log"]("AdBlock Enabled? ", _0x6bc731);
  }, 0x3e8);
}
_0x5a4c2f ||
  ((function (
    _0x50015e,
    _0x19bd57,
    _0x4200b3,
    _0x4f1076,
    _0x4f60ee,
    _0x376841,
    _0x101bfe,
  ) {
    _0x50015e["GoogleAnalyticsObject"] = _0x4f60ee;
    _0x50015e[_0x4f60ee] =
      _0x50015e[_0x4f60ee] ||
      function () {
        (_0x50015e[_0x4f60ee]["q"] = _0x50015e[_0x4f60ee]["q"] || [])["push"](
          arguments,
        );
      };
    _0x50015e[_0x4f60ee]["l"] = 0x1 * new Date();
    _0x376841 = _0x19bd57["createElement"](_0x4200b3);
    _0x101bfe = _0x19bd57["getElementsByTagName"](_0x4200b3)[0x0];
    _0x376841["async"] = 0x1;
    _0x376841["src"] = _0x4f1076;
    _0x101bfe["parentNode"]["insertBefore"](_0x376841, _0x101bfe);
  })(
    window,
    document,
    "script",
    "https://web.archive.org/web/20190628133418/https://www.google-analytics.com/analytics.js",
    "ga",
  ),
  ga("create", "UA-36494583-11", "auto"),
  ga("send", "pageview"));
var _0x334edd = 0x0,
  gamesPlayedSinceLastAd = 0x0;
if (window["localStorage"])
  var _0x2496d9 = 0x1 * window["localStorage"]["getItem"]("lastAdShowT") || 0x0,
    _0x21f2be = +new Date() - _0x2496d9,
    gamesPlayedSinceLastAd = 0x0 < _0x21f2be ? _0x2496d9 : 0x0,
    _0x334edd = 0x1 * window["localStorage"]["getItem"]("gamesSinceAd");
var lastAdShowT = 0x0,
  _0x299f15 = +new Date(),
  _0x10a2c0 = !0x1;
_0xae7438 && (_0x337a6d = !0x1);
var shouldShowVideoAd = function () {
    if (!_0x261d82())
      return (console["log"]("videoAd: no show: ads disabled"), !0x1);
    if (_0x337a6d)
      return (
        console["log"]("videoAd: test mode, always show video ad!"),
        !0x0
      );
    if (_0x6bc731)
      return (
        console["log"]("videoAd:\x20no\x20show:\x20ad\x20blocker\x20on!"),
        !0x1
      );
    console["log"](
      "lastAdShowT " +
        gamesPlayedSinceLastAd +
        "\x20," +
        (+new Date() - gamesPlayedSinceLastAd) / 0xea60 +
        "\x20mins\x20ago",
    );
    return 0x1 > lastAdShowT && 0x0 == gamesPlayedSinceLastAd
      ? (console["log"]("videoAd: no show: NEW PLAYER, no games yet started!"),
        !0x1)
      : 0xb4 < (+new Date() - gamesPlayedSinceLastAd) / 0x3e8 && 0x0 < _0x334edd
        ? (console["log"]("videoAd:\x20show:\x20time\x20limit\x20passed!"),
          !0x0)
        : 0x3 <= _0x334edd
          ? (console["log"]("videoAd:\x20show:\x203+\x20games\x20passed!"),
            !0x0)
          : !0x1;
  },
  _0x472408 = !0x1,
  _0x261d82 = function () {
    var _0x4f0f86 = _0xae7438 || "file:" == location["protocol"];
    return !_0x5a4c2f && !_0x4f0f86;
  },
  _0x1ec087 = function () {
    _0x472408 &&
      getScript(
        "//web.archive.org/web/20190628133418/http://api.adinplay.com/player/v2/MOP/mope.io/player.min.js",
        function () {
          "undefined" != typeof aipPlayer
            ? (console["log"]("Loading video preroll..."),
              (adplayer = new aipPlayer({
                AD_WIDTH: 0x3c0,
                AD_HEIGHT: 0x21c,
                AD_FULLSCREEN: !0x1,
                PREROLL_ELEM: document["getElementById"]("preroll"),
                AIP_COMPLETE: function () {
                  console["log"]("Video\x20ad\x20finished.");
                  _0x59a522(!0x0);
                },
              })))
            : (console["log"]("Video\x20ad\x20(blocked)\x20-finished."),
              _0x59a522(!0x1));
        },
      );
  };
function _0x5badf9() {
  if (!_0x5a4c2f)
    try {
      (console["log"]("BANNERADS: refreshing..."),
        factorem["refreshAds"]([0x1, 0x2], !0x0));
    } catch (_0x557018) {
      console["log"]("BANNERADS:\x20error\x20refreshing:\x20" + _0x557018);
    }
}
var _0xbe3fa5 = !0x0;
function _0x567a2c() {
  if (!_0x5a4c2f && _0xbe3fa5) {
    console["log"]("FREESTAR: removing/hiding ads");
    _0xbe3fa5 = !0x1;
    try {
      freestar["deleteAdSlots"]();
    } catch (_0x1bd5a6) {
      console["log"]("FREESTAR\x20AD\x20REMOVE\x20ERROR:\x20" + _0x1bd5a6);
    }
  }
}
function _0x507d9c() {
  if (!_0x5a4c2f && !_0xbe3fa5) {
    _0xbe3fa5 = !0x0;
    console["log"]("FREESTAR:\x20creating/refreshing\x20ads");
    try {
      freestar["newAdSlots"]([
        {
          placementName: "mope_300x250_336x280_top",
          slotId: "mope_300x250_336x280_top",
        },
        {
          placementName: "mope_970x90_728x90_bottom",
          slotId: "mope_970x90_728x90_bottom",
        },
      ]);
    } catch (_0x5821cd) {
      console["log"]("FREESTAR\x20AD\x20SHOW\x20ERROR:\x20" + _0x5821cd);
    }
  }
}
function _0x4685d0(_0x59efbe) {}
var _0x42fcac = !0x1,
  _0x2e197a = !0x1,
  _0x1d5d5e = new _0x75b278(0xa, "white");
_0x1d5d5e["setText"]("Connecting...");
_0x1d5d5e["renderScale"] = 0x1;
var _0x5ce917 = function () {
    _0x46b83e && (_0x46b83e["volume"] = 0.2);
    _0x10a2c0 = !0x0;
    _0x5e9ebc(!0x1);
    _0x42fcac = !0x0;
    _0x2e197a = !0x1;
    _0x472408
      ? adplayer["startPreRoll"]()
      : ((document["getElementById"]("pvVidContainer")["style"]["display"] =
          "block"),
        playPVAd());
  },
  _0x59a522 = function (_0x1e7bf5) {
    _0x10a2c0 || console["log"]("VIDEOADS: ad isn't playing!");
    _0x42fcac = _0x2e197a = _0x10a2c0 = !0x1;
    _0x472408 ||
      ((document["getElementById"]("pvVidContainer")["style"]["display"] =
        "none"),
      (document["getElementById"]("my-content-2")["style"]["display"] =
        "none"));
    if (
      _0x1e7bf5 &&
      ((_0x334edd = 0x0),
      (gamesPlayedSinceLastAd = +new Date()),
      window["localStorage"])
    )
      try {
        (window["localStorage"]["setItem"](
          "lastAdShowT",
          gamesPlayedSinceLastAd,
        ),
          window["localStorage"]["setItem"]("gamesSinceAd", _0x334edd));
      } catch (_0x5ed7f2) {}
    if (!_0x8723f2 && !_0x55a118) {
      _0x46b83e && (_0x46b83e["volume"] = 0.7);
      var _0x35e7d6 = _0x53ccfe("audio/click.mp3");
      if (_0x35e7d6)
        try {
          _0x35e7d6["play"]();
        } catch (_0x1ef4f9) {}
      console["log"](
        "VIDEOADS: Video done (success: " + _0x1e7bf5 + "), joining game!",
      );
      _0x36d45a(!0x1);
    }
  },
  getScript = function (_0x2fef19, _0x94e03a) {
    var _0x92d261 =
        document["head"] || document["getElementsByTagName"]("head")[0x0],
      _0xff9312 = document["createElement"]("script"),
      _0x247ec6 = !0x0;
    _0xff9312["async"] = "async";
    _0xff9312["type"] = "text/javascript";
    _0xff9312["charset"] = "UTF-8";
    _0xff9312["src"] = _0x2fef19;
    _0xff9312["onload"] = _0xff9312["onreadystatechange"] = function () {
      !_0x247ec6 ||
        (_0xff9312["readyState"] &&
          !/loaded|complete/["test"](_0xff9312["readyState"])) ||
        ((_0x247ec6 = !0x1),
        _0x94e03a(),
        (_0xff9312["onload"] = _0xff9312["onreadystatechange"] = null));
    };
    _0x92d261["appendChild"](_0xff9312);
  };
_0x5a4c2f || _0x1ec087();
var _0x56e0b6 = !0x1,
  _0x219413 = null,
  boltPlayerID = "player-2",
  _0x3baf2d = !0x0,
  playPVAd = function (_0x2ea71e) {
    _0x56e0b6 = !0x1;
    _0x2ea71e = document["getElementById"]("pvVidContainer");
    _0x219413 = setTimeout(function () {
      console["log"]("VIDEOADS: TIMEOUT: ad failed to start playing in time!");
      _0x59a522(!0x0);
    }, 0x2710);
    try {
      ((script = document["createElement"]("script")),
        (script["src"] =
          "https://web.archive.org/web/20190628133418/http://cdn.playwire.com/bolt/js/zeus/embed.js"),
        (script["type"] = "text/javascript"),
        (script["id"] = "script"),
        script["setAttribute"]("charset", "utf-8"),
        script["setAttribute"](
          "data-config",
          "https://web.archive.org/web/20190628133418/http://config.playwire.com/1018393/v2/pre_content.json",
        ),
        script["setAttribute"]("data-width", "100%"),
        script["setAttribute"]("data-height", "100%"),
        script["setAttribute"]("data-id", boltPlayerID),
        script["setAttribute"]("data-onready", "onBoltLoaded"),
        script["setAttribute"]("data-post-ad-container", "my-content-2"),
        script["setAttribute"](
          "data-theme",
          "https://web.archive.org/web/20190628133418/http://cdn.playwire.com/bolt/js/zeus/themes/orion/main.js",
        ),
        _0x2ea71e["appendChild"](script),
        console["log"]("VIDEOADS: loading player script..."));
    } catch (_0x272b33) {
      console["log"]("VIDEOADS: Script loading Error: " + _0x272b33);
    }
  };
window["onBoltLoaded"] = function (_0x7f8567) {
  console["log"]("BOLT: onBoltLoaded: playerName '" + _0x7f8567 + "\x27");
  Bolt["on"](_0x7f8567, "showHiddenContainer", function () {
    console["log"]("BOLT: showHiddenContainer fired");
    _0x59a522(_0x56e0b6);
  });
  Bolt["on"](_0x7f8567, Bolt["BOLT_AD_STARTED"], function () {
    clearTimeout(_0x219413);
    console["log"]("BOLT: AD Successfully started");
    _0x56e0b6 = _0x2e197a = !0x0;
  });
  Bolt["on"](_0x7f8567, Bolt["BOLT_AD_ERROR"], function () {
    console["log"]("BOLT: AD ERROR EVENT FIRED");
    _0x59a522(_0x56e0b6);
  });
};
if (_0x5a4c2f) {
  var _0x19fb60;
  (_0x19fb60 = document["getElementById"]("rightSide")) &&
    _0x19fb60["parentNode"]["removeChild"](_0x19fb60);
  (_0x19fb60 = document["getElementById"]("moneyRectBottomWrap")) &&
    _0x19fb60["parentNode"]["removeChild"](_0x19fb60);
  (_0x19fb60 = document["getElementById"]("moneyRectWrap")) &&
    _0x19fb60["parentNode"]["removeChild"](_0x19fb60);
}
var _0x28f827;
function _0x4915fa(_0x295640) {
  if (window["WebViewJavascriptBridge"])
    return _0x295640(WebViewJavascriptBridge);
  if (window["WVJBCallbacks"])
    return window["WVJBCallbacks"]["push"](_0x295640);
  window["WVJBCallbacks"] = [_0x295640];
  var _0x4b1953 = document["createElement"]("iframe");
  _0x4b1953["style"]["display"] = "none";
  _0x4b1953["src"] = "wvjbscheme://__BRIDGE_LOADED__";
  document["documentElement"]["appendChild"](_0x4b1953);
  setTimeout(function () {
    document["documentElement"]["removeChild"](_0x4b1953);
  }, 0x0);
}
_0x21d4bb &&
  _0x4915fa(function (_0x506c85) {
    _0x28f827 = _0x506c85;
  });
var _0x2469e8 = function () {
    _0x28f827 &&
      _0x21d4bb &&
      (console["log"]("Showing ad IOS..."),
      _0x28f827["callHandler"](
        "adShowCallBack",
        {
          foo: "bar",
        },
        function (_0x3b53f6) {
          console["log"]("JS got response " + _0x3b53f6);
        },
      ));
  },
  _0x338fa4 = function () {
    console["log"]("Showing\x20ad\x20android...");
    window["location"] = "myscheme://showAdmob";
  };
function _0x58e701() {
  console["log"]("showing\x20mobile\x20ad......");
  _0x21d4bb && _0x2469e8();
  _0x5be99f && _0x338fa4();
}
var _0x28ca9b =
    !!navigator["platform"] &&
    /iPad|iPhone|iPod/["test"](navigator["platform"]),
  _0x249811 =
    -0x1 < navigator["userAgent"]["toLowerCase"]()["indexOf"]("android");
if ((_0x28ca9b || _0x249811) && !_0x5a4c2f) {
  var _0x464737 = !0x1;
  if (window["localStorage"]) {
    _0x464737 = 0x0 < window["localStorage"]["getItem"]("oldVisitor");
    try {
      window["localStorage"]["setItem"]("oldVisitor", 0x1);
    } catch (_0x1152ee) {
      _0x464737 = !0x0;
    }
  }
  _0x464737 ||
    (_0x28ca9b
      ? (window["location"]["href"] =
          "https://web.archive.org/web/20190628133418/https://itunes.apple.com/us/app/mope.io/id1086471119?ls=1&mt=8")
      : _0x249811 &&
        (window["location"]["href"] =
          "https://web.archive.org/web/20190628133418/https://play.google.com/store/apps/details?id=tatarnykov.stan.mopeioandroid"));
}
var _0x458e9d = {},
  _0x504aa2 = null;
function _0x4293d2() {
  if (_0x8723f2) {
    _0x5cf09b["save"]();
    _0x3b84a9 += 0.1 * (waterBarPerc_n - _0x3b84a9);
    xpPer += 0.03 * (_0x18aad - xpPer);
    var _0x466a6a = _0x521331[joystickDirArrowAngle];
    _0x466a6a &&
      ((_0x41418b = _0x466a6a["animalType"]),
      (joystickDirArrowAngle_nDelta = _0x466a6a["animalSpecies"]),
      (joystickDistF = _0x466a6a["animalSubSpecies"]));
    var _0x466a6a = 0x1,
      _0x24f83a = 0x19 >= _0x3b84a9;
    _0x24f83a &&
      (_0x466a6a =
        0.7 +
        0.3 * Math["sin"](((0x2 * Math["PI"]) / 1.2) * (_0x2d5a16 / 0x3e8)));
    var _0x277cea = Math["min"](0x1c2, 0.9 * _0xfb08b) * _0x35e2ae,
      _0x43cef9 = 0x1e * _0x35e2ae,
      _0x243cfd = _0xfb08b / 0x2,
      _0x3a3692 = _0x4b09d5 - 0x3c * _0x35e2ae;
    _0x4d8db1 &&
      ((_0x5cf09b["globalAlpha"] = 0.35 * _0x466a6a),
      (_0x5cf09b["fillStyle"] = "#000000"),
      _0x5cf09b["fillRect"](
        _0x243cfd - _0x277cea / 0x2,
        _0x3a3692 - _0x43cef9 / 0x2,
        _0x277cea,
        _0x43cef9,
      ),
      (_0x5cf09b["globalAlpha"] = _0x466a6a),
      (_0x5cf09b["fillStyle"] =
        0x2 == joystickDistF_n
          ? col_lava
          : 0x3 == joystickDistF_n
            ? col_energy
            : _0x30e93b || 0x1 == joystickDistF_n
              ? col_air
              : col_wat1),
      _0x5cf09b["fillRect"](
        _0x243cfd - _0x277cea / 0x2,
        _0x3a3692 - _0x43cef9 / 0x2,
        (_0x3b84a9 / 0x64) * _0x277cea,
        _0x43cef9,
      ),
      (_0x5cf09b["fillStyle"] = _0x2cf167
        ? _0x24f83a
          ? col_food1
          : "orange"
        : _0x24f83a
          ? col_food1
          : "white"),
      (_0x5cf09b["globalAlpha"] = 0x1 * _0x466a6a),
      _0x5275e7["setText"](
        0x1 == joystickDistF_n
          ? _0x24f83a
            ? "LOW AIR"
            : "AIR"
          : 0x2 == joystickDistF_n
            ? _0x24f83a
              ? "LOW LAVA"
              : "LAVA"
            : 0x3 == joystickDistF_n
              ? _0x24f83a
                ? "LOW ENERGY"
                : "ENERGY"
              : _0x24f83a
                ? "LOW WATER"
                : "WATER",
      ),
      _0x5275e7["setFontSize"](0x16 * _0x35e2ae),
      0x4 == joystickDistF_n
        ? _0x5275e7["setColor"]("black")
        : _0x5275e7["setColor"](_0x24f83a ? col_food1 : "white"),
      (_0x5275e7["x"] = _0x243cfd),
      (_0x5275e7["y"] = _0x3a3692),
      (_0x5cf09b["globalAlpha"] *= _0x24f83a ? 0x1 : 0.5),
      _0x5275e7["draw"]());
    _0x3a3692 = _0x4b09d5 - _0x43cef9 / 0x2 - 0x5;
    _0x277cea = 0.9 * _0xfb08b;
    _0x1651d0 &&
      ((_0x5cf09b["globalAlpha"] = 0.35),
      (_0x5cf09b["fillStyle"] = "#000000"),
      _0x5cf09b["fillRect"](
        _0x243cfd - _0x277cea / 0x2,
        _0x3a3692 - _0x43cef9 / 0x2,
        _0x277cea,
        _0x43cef9,
      ),
      (_0x5cf09b["globalAlpha"] = 0x1),
      (_0x5cf09b["fillStyle"] = "#F3C553"),
      _0x5cf09b["fillRect"](
        _0x243cfd - _0x277cea / 0x2,
        _0x3a3692 - _0x43cef9 / 0x2,
        (xpPer / 0x64) * _0x277cea,
        _0x43cef9,
      ),
      (_0x5cf09b["globalAlpha"] = 0x1),
      _0x7a6a08["setText"](
        "" +
          _0x4220a9(xp) +
          " xp  (" +
          _0x4220a9(_0x4c662f) +
          " xp Next Animal)",
      ),
      _0x7a6a08["setFontSize"](0x16 * _0x35e2ae),
      (_0x7a6a08["x"] = _0x243cfd),
      (_0x7a6a08["y"] = _0x3a3692),
      _0x7a6a08["draw"]());
    _0x5cf09b["globalAlpha"] = 0x1;
    if (_0x5a6401)
      for (_0x466a6a = 0x0; _0x466a6a < _0x32c085["length"]; _0x466a6a++)
        _0x32c085[_0x466a6a]["draw"]();
    _0x31338c && _0x5b6bbe();
    _0x284cb6 &&
      ((_0x948b0 += 0.1 * ((_0x1eb484 ? 0x1 : 0x0) - _0x948b0)),
      0.005 < _0x948b0 &&
        _0x8723f2 &&
        ((_0x5cf09b["globalAlpha"] = 0.3 * _0x948b0),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          _0x47eaf5,
          _0x34fd05,
          joystickRad * _0xde5f68,
          0x0,
          0x2 * Math["PI"],
        ),
        (_0x5cf09b["fillStyle"] = "#000000"),
        _0x5cf09b["fill"](),
        (_0x5cf09b["globalAlpha"] = 0.5 * _0x948b0),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          _0x399d15,
          _0x5cb0bb,
          joystickRad * _0xde5f68 * 0.57,
          0x0,
          0x2 * Math["PI"],
        ),
        (_0x5cf09b["fillStyle"] = "#000000"),
        _0x5cf09b["fill"](),
        (_0x466a6a = 0.3 * _0x2d68cf),
        (_0x2d68cf -= _0x466a6a),
        (_0x1539a6 += _0x466a6a),
        (_0x59352c += 0.1 * (_0x2d04c7 - _0x59352c)),
        _0x5cf09b["save"](),
        _0x5cf09b["translate"](_0xfb08b / 0x2, _0x4b09d5 / 0x2),
        _0x5cf09b["rotate"](_0x1539a6),
        (_0x5cf09b["globalAlpha"] = 0.5 * _0x948b0),
        _0x5cf09b["beginPath"](),
        (_0x5cf09b["fillStyle"] = "#000000"),
        (_0x466a6a = 0x28 * _0xde5f68),
        _0x521331[joystickDirArrowAngle] &&
          (_0x466a6a =
            (0x9 + _0x521331[joystickDirArrowAngle]["rad"]) * _0x4e0107),
        (_0x466a6a *= 0.1 + 0.9 * _0x59352c),
        (_0x24f83a = 0xf * _0xde5f68),
        _0x5cf09b["moveTo"](
          _0x466a6a + 0x1e * _0xde5f68 * (0.2 + 0.8 * _0x59352c),
          0x0,
        ),
        _0x5cf09b["lineTo"](_0x466a6a, _0x24f83a / 0x2),
        _0x5cf09b["lineTo"](_0x466a6a, -_0x24f83a / 0x2),
        _0x5cf09b["closePath"](),
        _0x5cf09b["fill"](),
        _0x5cf09b["restore"]()));
    for (_0x466a6a = _0x1e40ae["length"] - 0x1; 0x0 <= _0x466a6a; _0x466a6a--)
      ((_0x24f83a = _0x1e40ae[_0x466a6a]),
        _0x24f83a["draw"](),
        _0x24f83a["timedOut"] && _0x1e40ae["splice"](_0x466a6a, 0x1));
    _0x5cf09b["restore"]();
    null != _0x1427a2 &&
      (_0x5cf09b["save"](),
      _0x1427a2["width"] &&
        _0x5cf09b["drawImage"](
          _0x1427a2,
          _0xfb08b / 0x2 - _0x1427a2["width"] / 0x2,
          _0x591b4d,
          _0x1427a2["width"],
          _0x1427a2["height"],
        ),
      _0x5cf09b["restore"]());
  }
}
var screenText = "Ready to survive!",
  screenTextFontSize = 0x19,
  screenTextCol = "white",
  _0x2db402 = +new Date() + 0x0,
  _0x59c873 = [],
  _0x5437fb = +new Date() + 0x0,
  _0x2f9651 = 0x0,
  _0x248d4c = 0x64,
  _0x5c1178 = 0x2,
  _0x379f20 = !0x1,
  _0x55a118 = !0x1,
  _0x2edea0 = 0x0,
  _0x402dcc = [],
  _0x39f9db = !0x1,
  _0x32544d = 0x0,
  _0x535799 = 0x0;
function _0x4fc491(_0x46918, _0x54c050) {
  screenText = _0x46918;
  _0x2db402 = +new Date() + _0x54c050;
}
var _0x3c7268 = null;
function _0x35f51a() {
  _0x1e8282 &&
    (null == _0x3c7268 &&
      _0x3bc8fe &&
      ((_0x3c7268 = new _0x75b278(0x32 * _0x35e2ae, "black")),
      (_0x3c7268["multiLine"] = !0x0),
      _0x3c7268["setText"](
        (_0xae7438 ? "Experimental\n      " : "beta") +
          "\x20v" +
          serverVer +
          "." +
          _0x3bc8fe,
      ),
      (_0x3c7268["strokeW"] = 0x0),
      (_0x3c7268["renderScale"] = 0x5),
      _0x3c7268["setColor"]("black"),
      (_0x3c7268["draw"] = function () {
        if (this["_text"]) {
          var _0x3e8c8b = this["renderScale"],
            _0x265713 = this["getRenderedCanvas"](),
            _0x100ca1 = _0x265713["width"] / _0x3e8c8b,
            _0x3e8c8b = _0x265713["height"] / _0x3e8c8b;
          _0x5cf09b["drawImage"](
            _0x265713,
            _0xfb08b - 1.1 * _0x100ca1,
            _0x4b09d5 - 1.5 * _0x3e8c8b,
            _0x100ca1,
            _0x3e8c8b,
          );
        }
      })),
    null != _0x3c7268 &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = 0.3),
      (_0x3c7268["x"] = _0xfb08b / 0x2),
      (_0x3c7268["y"] = _0x4b09d5 / 0x2),
      _0x3c7268["draw"](),
      _0x5cf09b["restore"]()));
}
function _0xcf491f() {
  var _0x1537d5 = (_0x2db402 - _0x2d5a16) / 0x3e8 / 0x1,
    _0x1537d5 = 0x0 > _0x1537d5 ? 0x0 : 0x1 < _0x1537d5 ? 0x1 : _0x1537d5;
  0x0 < _0x1537d5 &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = _0x1537d5),
    _0x30249e["setText"](screenText),
    _0x30249e["setColor"](screenTextCol),
    (screenTextFontSize = "SPECTATE MODE" == screenText ? 0x32 : 0x19),
    _0x30249e["setFontSize"](screenTextFontSize * _0x35e2ae),
    (_0x30249e["x"] = _0xfb08b / 0x2),
    (_0x30249e["y"] = 0.3 * _0x4b09d5),
    _0x30249e["draw"](),
    _0x5cf09b["restore"]());
  _0x1537d5 = 0x0 < _0x5437fb - _0x2d5a16 ? 0x1 : 0x0;
  _0x2f9651 += 0.05 * (_0x1537d5 - _0x2f9651);
  if (0.01 < _0x2f9651 && !_0x525408 && _0x379f20) {
    _0x5cf09b["save"]();
    _0x5cf09b["translate"](
      _0xfb08b / 0x2,
      _0x4b09d5 * (0.9 + 0.3 * (0x1 - _0x2f9651)),
    );
    if ((_0x1537d5 = _0x16cb24("./img/howToPlay1.png"))) {
      var _0x499dec = ((0.2 * _0x4b09d5) / _0x1537d5["height"]) * _0x2f9651;
      _0x5cf09b["drawImage"](
        _0x1537d5,
        -0.5 * _0x1537d5["width"] * _0x499dec,
        -0x1 * _0x1537d5["height"] * _0x499dec,
        _0x1537d5["width"] * _0x499dec,
        _0x1537d5["height"] * _0x499dec,
      );
    }
    _0x5cf09b["restore"]();
  }
  _0x1537d5 = _0x55a118 ? 0x1 : 0x0;
  _0x2edea0 += 0.1 * (_0x1537d5 - _0x2edea0);
  if (0.01 < _0x2edea0) {
    if (0x0 < _0x402dcc["length"]) {
      _0x5cf09b["save"]();
      _0x5cf09b["translate"](0x0, -0.5 * _0x4b09d5 * (0x1 - _0x2edea0));
      for (
        var _0x1537d5 = 0xaa * _0x35e2ae,
          _0x499dec = _0x1537d5 + 0x14,
          _0x46248f =
            _0xfb08b / 0x2 -
            (Math["max"](0x0, _0x402dcc["length"] - 0x1) * (0xa + _0x1537d5) +
              (_0x499dec - _0x1537d5)) /
              0x2,
          _0x17afa3 = 0x0;
        _0x17afa3 < _0x402dcc["length"];
        _0x17afa3++
      ) {
        var _0x303d40 = _0x402dcc[_0x17afa3];
        _0x303d40["buttonScaleF"] =
          0x0 == _0x17afa3 ? _0x499dec / _0x1537d5 : 0x1;
        _0x303d40["w"] = _0x1537d5;
        _0x303d40["h"] = _0x1537d5;
        _0x303d40["x"] = _0x46248f;
        _0x303d40["y"] = 0.25 * _0x4b09d5;
        _0x46248f +=
          (_0x303d40["w"] / 0x2) * _0x303d40["buttonScaleF"] +
          _0x1537d5 / 0x2 +
          0xa;
      }
      _0x5cf09b["globalAlpha"] = _0x2edea0;
      for (_0x17afa3 = 0x0; _0x17afa3 < _0x402dcc["length"]; _0x17afa3++)
        ((_0x303d40 = _0x402dcc[_0x17afa3]), _0x303d40["draw"]());
    }
    _0x1537d5 = Math["max"](0x0, _0x535799 - _0x2d5a16) / 0x3e8;
    _0x499dec = 0x1;
    0x0 != _0x1537d5 &&
      0x8 > _0x1537d5 &&
      (_0x499dec =
        0.7 +
        0.3 * Math["sin"](((0x2 * Math["PI"]) / 1.2) * (_0x2d5a16 / 0x3e8)));
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] = _0x2edea0 * _0x499dec;
    _0x5cf09b["fillStyle"] =
      0x0 != _0x1537d5 && 0x8 > _0x1537d5 ? "red" : "white";
    _0x5cf09b["font"] = 0x19 * _0x35e2ae + "px Arial";
    _0x5cf09b["lineWidth"] = 0x1;
    _0x5cf09b["textAlign"] = "center";
    _0x5cf09b["textBaseline"] = "middle";
    _0x525408 ||
      ((_0x5cf09b["shadowOffsetX"] = 0x1),
      (_0x5cf09b["shadowOffsetY"] = 0x1),
      (_0x5cf09b["shadowColor"] = "black"));
    _0x1537d5 =
      0x0 < _0x1537d5 ? " (auto in " + Math["trunc"](_0x1537d5) + "s)" : "";
    _0x5cf09b["fillText"](
      _0x39f9db
        ? "Choose which animal to spawn as:"
        : "Choose an upgrade:" + _0x1537d5,
      _0xfb08b / 0x2,
      _0x402dcc[0x0]["y"] - _0x402dcc[0x0]["w"] / 0x2 - 0x19 * _0xde5f68,
    );
    _0x5cf09b["restore"]();
    _0x5cf09b["restore"]();
  }
  null != _0x266c3f && _0x266c3f["interface"]();
  _0x3e9563();
  null != _0x2142cb &&
    _0x2142cb["width"] &&
    _0x5cf09b["drawImage"](
      _0x2142cb,
      _0xfb08b / 0x2 - _0x2142cb["width"] / 0x2,
      _0x41778c,
      _0x2142cb["width"],
      _0x2142cb["height"],
    );
  _0x443531();
  _0x3d4bae();
  _0x4ba281();
}
function _0x3d4bae() {
  if (null != _0x266c3f && _0x266c3f["interfaceButtons"])
    for (
      var _0x45b4b3 = 0x0;
      _0x45b4b3 < _0x266c3f["interfaceButtons"]["length"];
      _0x45b4b3++
    ) {
      var _0x4396f5 = _0x266c3f["interfaceButtons"][_0x45b4b3];
      _0x4396f5["isVisible"] && _0x4396f5["draw"]();
    }
}
var _0x3cf3d7 = 0xfa,
  _0x294f2b = 0xfa,
  gameMouseY = 0x0,
  lastMouseX = 0x0,
  lastMouseY = 0x0;
function _0x2110b1(_0x5c5c1c) {
  _0x3cf3d7 = (_0x20d9a4 / _0x1513cb) * _0x294f2b;
  _0x1b94af || (_0x1b94af = document["createElement"]("canvas"));
  _0x1b94af["width"] = _0x3cf3d7;
  _0x1b94af["height"] = _0x294f2b;
  var _0x4594b2 = _0x1b94af["getContext"]("2d");
  _0x4594b2["globalAlpha"] = 0.35;
  _0x4594b2["fillStyle"] = "#000000";
  _0x4594b2["fillRect"](0x0, 0x0, _0x1b94af["width"], _0x1b94af["height"]);
  var _0x40a3ed = _0x3cf3d7 / 0xc8,
    _0x538ef9 = _0x294f2b / 0xc8;
  gameMouseY = _0x5c5c1c["readUInt16"]();
  oceanH = _0x5c5c1c["readUInt16"]();
  lastMouseX = _0x5c5c1c["readUInt16"]();
  lastMouseY = _0x5c5c1c["readUInt16"]();
  desertW = _0x5c5c1c["readUInt16"]();
  desertH = _0x5c5c1c["readUInt16"]();
  landW = _0x5c5c1c["readUInt16"]();
  landH = _0x5c5c1c["readUInt16"]();
  for (var _0x3fdc0f = 0x0; 0x2 > _0x3fdc0f; _0x3fdc0f++) {
    _0x4594b2["fillStyle"] = _0xa0ba75;
    _0x4594b2["globalAlpha"] = 0.5;
    var _0x39a905 = _0x3cf3d7 / _0x20d9a4;
    0x0 == _0x3fdc0f
      ? _0x4594b2["fillRect"](
          0x0 * _0x39a905,
          lastMouseY * _0x39a905,
          gameMouseY * _0x39a905,
          oceanH * _0x39a905,
        )
      : _0x4594b2["fillRect"](
          (_0x20d9a4 - gameMouseY) * _0x39a905,
          lastMouseY * _0x39a905,
          gameMouseY * _0x39a905,
          oceanH * _0x39a905,
        );
  }
  _0x4594b2["fillStyle"] = "white";
  _0x4594b2["globalAlpha"] = 0.5;
  _0x39a905 = _0x3cf3d7 / _0x20d9a4;
  _0x4594b2["fillRect"](
    (_0x20d9a4 / 0x2 - lastMouseX / 0x2) * _0x39a905,
    0x0 * _0x39a905,
    lastMouseX * _0x39a905,
    lastMouseY * _0x39a905,
  );
  _0x4594b2["fillStyle"] = "#c8b745";
  _0x4594b2["globalAlpha"] = 0.5;
  _0x39a905 = _0x3cf3d7 / _0x20d9a4;
  _0x4594b2["fillRect"](
    (_0x20d9a4 / 0x2 - desertW / 0x2) * _0x39a905,
    (_0x1513cb - desertH) * _0x39a905,
    desertW * _0x39a905,
    desertH * _0x39a905,
  );
  _0x4594b2["fillStyle"] = "#26A73A";
  _0x4594b2["globalAlpha"] = 0.5;
  _0x39a905 = _0x3cf3d7 / _0x20d9a4;
  _0x4594b2["fillRect"](
    (_0x20d9a4 / 0x2 - landW / 0x2) * _0x39a905,
    lastMouseY * _0x39a905,
    landW * _0x39a905,
    landH * _0x39a905,
  );
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = _0xa0ba75;
  _0x4594b2["globalAlpha"] = 0.5;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++) {
    var _0x17ab2f = _0x5c5c1c["readUInt16"]() * (_0x3cf3d7 / _0x20d9a4),
      _0x5c45c6 = _0x5c5c1c["readUInt16"]() * (_0x294f2b / _0x1513cb),
      _0x590d60 = _0x5c5c1c["readUInt16"]() * (_0x3cf3d7 / _0x20d9a4),
      _0x39a3d3 = _0x5c5c1c["readUInt16"]() * (_0x294f2b / _0x1513cb);
    _0x4594b2["globalAlpha"] = 0.5;
    _0x4594b2["fillRect"](
      _0x590d60 - _0x17ab2f / 0x2,
      _0x39a3d3 - _0x5c45c6 / 0x2,
      _0x17ab2f,
      _0x5c45c6,
    );
  }
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_lava;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = 0x5 * _0x5c5c1c["readUInt8"]()),
      (_0x5c45c6 = _0x5c5c1c["readUInt16"]() * (_0x3cf3d7 / _0x20d9a4)),
      (_0x590d60 = _0x5c5c1c["readUInt16"]() * (_0x294f2b / _0x1513cb)),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x5c45c6,
        _0x590d60,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x17ab2f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_wat1;
  _0x4594b2["globalAlpha"] = 0.5;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = "#907A33";
  _0x4594b2["globalAlpha"] = 0.7;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = "#7BB7BB";
  _0x4594b2["globalAlpha"] = 0.85;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_outline_land;
  _0x4594b2["globalAlpha"] = 0x1;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = "#A89937";
  _0x4594b2["globalAlpha"] = 0.6;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_food1;
  _0x4594b2["globalAlpha"] = 0x1;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](2.5, (_0x3cf3d7 / _0x20d9a4) * 0x28),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_wat1;
  _0x4594b2["globalAlpha"] = 0x1;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](2.5, (_0x3cf3d7 / _0x20d9a4) * 0x32),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_quickSand;
  _0x4594b2["globalAlpha"] = 0.5;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
  _0x39a905 = _0x5c5c1c["readUInt16"]();
  _0x4594b2["fillStyle"] = col_oasis;
  _0x4594b2["globalAlpha"] = 0.5;
  for (_0x3fdc0f = 0x0; _0x3fdc0f < _0x39a905; _0x3fdc0f++)
    ((_0x17ab2f = _0x5c5c1c["readUInt8"]() * _0x40a3ed),
      (_0x5c45c6 = _0x5c5c1c["readUInt8"]() * _0x538ef9),
      (_0x590d60 = 0x5 * _0x5c5c1c["readUInt8"]()),
      _0x4594b2["beginPath"](),
      _0x4594b2["arc"](
        _0x17ab2f,
        _0x5c45c6,
        Math["max"](0x1, (_0x3cf3d7 / _0x20d9a4) * _0x590d60),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x4594b2["fill"]());
}
var _0x1e40ae = [],
  _0x35b542 = 0x0,
  canvasW = 0x0;
function _0x21ebdd(_0x21f5c9, _0xb1dab4) {
  var _0x5bbcd4 = _0x21f5c9 - _0x35b542;
  0x0 != _0x21f5c9 - _0x35b542 &&
    0.7 < (_0x2d5a16 - canvasW) / 0x3e8 &&
    ((_0x35b542 = _0x21f5c9),
    (canvasW = _0x2d5a16),
    (_0x5bbcd4 = new _0x861d0a(_0x5bbcd4)),
    _0x1e40ae["push"](_0x5bbcd4));
}
function _0x54c1db() {
  _0xcb14b && null != _0x266c3f && _0x266c3f["drawLeaderboard"]();
}
function _0x140ff2() {
  if (
    _0x304b44 &&
    0x1f4 <= _0xfb08b / _0xde5f68 &&
    _0x1b94af &&
    _0x1b94af["width"] &&
    _0x8723f2
  ) {
    _0x5cf09b["drawImage"](
      _0x1b94af,
      _0xfb08b - (0xa * _0xde5f68 + _0x1b94af["width"] * _0x35e2ae),
      0xa * _0xde5f68,
      _0x3cf3d7 * _0x35e2ae,
      _0x294f2b * _0x35e2ae,
    );
    var _0xae29f4 = _0x521331[joystickDirArrowAngle];
    _0xae29f4 && _0x4ef5ab(_0xae29f4, "white", 0x1);
    null != _0x171235 &&
      _0x171235["id"] != joystickDirArrowAngle &&
      _0x4ef5ab(_0x171235, "cyan", 0x1);
  }
}
function _0x4ef5ab(_0x1971c6, _0x198eb8, _0x257608) {
  _0x1971c6 &&
    ((_0x5cf09b["fillStyle"] = _0x198eb8),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      _0xfb08b -
        (0xa * _0xde5f68 + _0x1b94af["width"] * _0x35e2ae) +
        (_0x1971c6["x"] * _0x1b94af["width"] * _0x35e2ae) / _0x20d9a4,
      0xa * _0xde5f68 +
        (_0x1971c6["y"] * _0x1b94af["height"] * _0x35e2ae) / _0x1513cb,
      _0xde5f68 *
        Math["max"](0x3, (_0x1b94af["width"] / _0x20d9a4) * _0x1971c6["rad"]) *
        _0x257608,
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"]());
}
function _0x2fe2e3(_0x4695b, _0x169848, _0x3ca539) {
  _0x4695b &&
    ((_0x5cf09b["fillStyle"] = _0x169848),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      _0xfb08b -
        (0xa * _0xde5f68 + _0x1b94af["width"] * _0x35e2ae) +
        (_0x4695b["x"] * _0x1b94af["width"] * _0x35e2ae) / _0x20d9a4,
      0xa * _0xde5f68 +
        (_0x4695b["y"] * _0x1b94af["height"] * _0x35e2ae) / _0x1513cb,
      _0xde5f68 * Math["max"](0x2, _0x4695b["rad"]) * _0x3ca539,
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"]());
}
function _0x514e28(_0x4e423e, _0x442967, _0x52a357) {
  _0x123ed2 = null;
  if (0x0 != _0x4e423e["length"]) {
    _0x123ed2 = document["createElement"]("canvas");
    _0x442967 = _0x123ed2["getContext"]("2d");
    var _0x350be1;
    _0x350be1 = 0x37 + 0x16 * _0x4e423e["length"];
    _0x123ed2["width"] = 0x10e;
    _0x123ed2["height"] = _0x350be1;
    _0x442967["globalAlpha"] = 0.2;
    _0x442967["fillStyle"] = "#000000";
    _0x442967["fillRect"](0x0, 0x0, _0x123ed2["width"], _0x123ed2["height"]);
    _0x442967["globalAlpha"] = 0x1;
    _0x442967["fillStyle"] = "#FFFFFF";
    _0x350be1 = _0x139312["name"];
    _0x442967["font"] = "24px Arial";
    _0x525408 ||
      ((_0x442967["shadowOffsetX"] = 0x1), (_0x442967["shadowOffsetY"] = 0x1));
    _0x442967["shadowColor"] = "black";
    _0x442967["fillText"](
      _0x350be1,
      _0x123ed2["width"] / 0x2 -
        _0x442967["measureText"](_0x350be1)["width"] / 0x2,
      0x28,
    );
    var _0x3f6095;
    _0x442967["textAlign"] = "left";
    _0x442967["font"] = "17px\x20Arial";
    for (_0x3f6095 = 0x0; _0x3f6095 < _0x4e423e["length"]; ++_0x3f6095)
      ((_0x350be1 = _0x300d10 ? "" : _0x4e423e[_0x3f6095]["name"] || "mope.io"),
        _0x52a357 == _0x4e423e[_0x3f6095]["rank"]
          ? ((_0x442967["fillStyle"] = "#FEED92"),
            _0x300d10 && (_0x350be1 = "you"))
          : (_0x442967["fillStyle"] = "#FFFFFF"),
        (_0x350be1 =
          _0x4e423e[_0x3f6095]["rank"] +
          ".\x20" +
          _0x350be1 +
          "\x20(" +
          _0x4220a9(_0x4e423e[_0x3f6095]["score"]) +
          ")"),
        _0x442967["fillText"](_0x350be1, 0xf, 0x41 + 0x16 * _0x3f6095));
  }
}
var _0xfdde0a = !0x0;
function _0x5e9ebc(_0xd2335f) {
  _0xfdde0a = _0xd2335f;
  document["getElementById"]("startMenuWrapper")["style"]["display"] = _0xd2335f
    ? "block"
    : "none";
  _0x4685d0(_0xd2335f);
}
function _0x46bee7() {}
function _0x1db167() {
  _0x5e9ebc(!0x0);
  document["getElementById"]("moneyRectangle")["style"]["marginTop"] = "55px";
  document["getElementById"]("mopeMenu")["style"]["display"] = "block";
  document["getElementById"]("endScreen")["style"]["display"] = "none";
}
function _0xc29dcc() {}
function _0x3e68b4() {
  document["getElementById"]("mopeMenu")["style"]["display"] = "block";
}
function _0x384288() {
  console["log"]("client objs reset!");
  _0x346444 = [];
  _0x521331 = {};
  _0x48cc20 = [];
}
var _0x2a5b19 = function (
  _0x5a1e96,
  _0x227834,
  _0x3c3f5b,
  _0x433fb1,
  _0x280a3e,
) {
  _0x5a1e96["fillText"](_0x227834, _0x433fb1, _0x280a3e);
  _0x5a1e96["fillText"](":\x20" + _0x3c3f5b, _0x433fb1 + 0x78, _0x280a3e);
};
function _0x2f2f57() {
  if (_0x169ab7 && !disable1v1Button) {
    var _0x276d51 = new _0x41d505(0x2);
    _0x276d51["writeUInt8"](0x34);
    _0x276d51["writeUInt8"](0x0);
    _0x258aef(_0x276d51);
  }
}
function _0x5b6bbe() {
  _0x1dbc33 &&
    (null == _0x13f334
      ? ((_0x13f334 = new _0x457911(
          0x0,
          0x0,
          0x3c,
          0x3c,
          "Invite for 1v1",
          0x1e,
        )),
        (_0x13f334["showLabeleOnHover"] = !0x0),
        (_0x13f334["textShadow"] = !0x0),
        (_0x13f334["drawTextOnHowever"] = function () {
          0.01 < _0x17b398 ||
            this["drawText"](this["w"] / 0x2, this["h"] + this["h"] / 0x2);
        }),
        (_0x13f334["onClick"] = function () {
          0.01 < _0x17b398 ||
            this["clicked"] ||
            ((this["isVisible"] = !0x1),
            (this["clicked"] = !0x0),
            (this["isHighLighted"] = !0x1),
            _0x2f2f57());
        }),
        (_0x13f334["onMouseMove"] = function () {}),
        (_0x13f334["update"] = function () {
          this["x"] = _0xfb08b / 0x2 - this["w"] / 0x2;
          this["y"] = 0x2d * _0x35e2ae + this["h"] / 0x2;
        }),
        (_0x13f334["onInterfaceReset"] = function () {
          this["isVisible"] = !0x1;
          _0x13f334 = null;
        }),
        (_0x13f334["onAfterDraw"] = function () {
          var _0x1312a4 = _0x16cb24("img/icons/1v1.png");
          if (_0x1312a4) {
            _0x5cf09b["save"]();
            var _0x5305e8 = 0.8 * this["w"],
              _0x3ec4a1 = (this["w"] - _0x5305e8) / 0x2;
            _0x5cf09b["drawImage"](
              _0x1312a4,
              this["x"] + _0x3ec4a1,
              this["y"] + _0x3ec4a1,
              _0x5305e8,
              _0x5305e8,
            );
            _0x5cf09b["restore"]();
          }
          if (0.01 < _0x17b398) {
            this["alpha"] = 0.1;
            rechargeTotalT = 0x3a98;
            rechargeEndT = +new Date() + 0x3e8 * _0x17b398;
            _0x1312a4 =
              Math["max"](0x0, rechargeEndT - _0x2d5a16) / rechargeTotalT;
            _0x5cf09b["save"]();
            _0x5cf09b["fillStyle"] = "#000000";
            var _0x5305e8 = this["x"],
              _0x3ec4a1 = this["y"],
              _0x10d5b9 = this["w"],
              _0x5ec067 = 0.5 * this["h"];
            _0x5cf09b["globalAlpha"] = 0.1;
            _0x5cf09b["fillRect"](
              _0x5305e8,
              _0x3ec4a1 + _0x5ec067 / 0x2,
              _0x10d5b9,
              _0x5ec067,
            );
            _0x5cf09b["globalAlpha"] = 0x1;
            _0x5cf09b["fillStyle"] = "#F3C553";
            _0x5cf09b["fillRect"](
              _0x5305e8,
              _0x3ec4a1 + _0x5ec067 / 0x2,
              _0x10d5b9 * _0x1312a4,
              _0x5ec067,
            );
            _0x5cf09b["restore"]();
          } else this["alpha"] = disable1v1Button ? 0.1 : 0x1;
        }),
        _0x266c3f["interfaceButtons"]["push"](_0x13f334))
      : null != _0x13f334 &&
        ((_0x13f334["isVisible"] = _0x169ab7),
        _0x13f334["isVisible"] && (_0x13f334["clicked"] = !0x1),
        _0x13f334["draw"]()));
}
var gameH = 0x0,
  _0x2142cb = null,
  _0x41778c = 0x0;
function _0x3e9563() {
  if (0x0 == _0x2c0613["length"]) (_0xae425f(), (_0x2142cb = null));
  else if (
    (null == _0x2142cb && (_0x2142cb = document["createElement"]("canvas")),
    null != _0x2142cb)
  ) {
    var _0x36a411 = _0x2142cb["getContext"]("2d"),
      _0x5c247f = 0xc8 + 0x50 * _0x2c0613["length"];
    _0x2142cb["width"] = 0x1ae;
    _0x2142cb["height"] = _0x5c247f + 0xa;
    _0x41778c = 0x12c;
    _0x36a411["globalAlpha"] = 0.2;
    _0x36a411["fillStyle"] = "#000000";
    _0x36a411["fillRect"](0x0, 0x0, _0x2142cb["width"], _0x2142cb["height"]);
    _0x36a411["fillStyle"] = "#000000";
    _0x36a411["fillRect"](
      0x5,
      0x5,
      _0x2142cb["width"] - 0xa,
      _0x2142cb["height"] - 0xa,
    );
    var _0x633377;
    _0x36a411["globalAlpha"] = 0x1;
    _0x36a411["fillStyle"] = "#FFFFFF";
    _0x36a411["font"] = "30px Arial";
    _0x633377 = 0x3c;
    var _0xf98e03 = "1v1 REQUEST";
    _0x36a411["font"] = "30px Arial";
    _0x36a411["fillText"](
      _0xf98e03,
      _0x2142cb["width"] / 0x2 -
        _0x36a411["measureText"](_0xf98e03)["width"] / 0x2,
      _0x633377,
    );
    _0x5c247f = 0x64;
    for (r = 0x0; r < _0x2c0613["length"]; r++) {
      var _0x370fcd = _0x2c0613[r];
      _0x36a411["save"]();
      _0x36a411["fillStyle"] = "red";
      _0x36a411["globalAlpha"] = 0.5;
      _0x36a411["fillRect"](_0x2142cb["width"] - 0x3c, 0xa, 0x32, 0x32);
      _0x36a411["restore"]();
      _0x36a411["save"]();
      _0xf98e03 = "" + _0x370fcd["dur"];
      _0x36a411["font"] = "30px Arial";
      _0x36a411["fillText"](
        _0xf98e03,
        _0x2142cb["width"] -
          0x23 -
          _0x36a411["measureText"](_0xf98e03)["width"] / 0x2,
        0x2d,
      );
      _0x36a411["restore"]();
      _0x36a411["font"] = "20px Arial";
      _0xf98e03 = _0x370fcd["requestee"] + " invites you for 1v1 ";
      _0x36a411["fillText"](
        _0xf98e03,
        _0x2142cb["width"] / 0x2 -
          _0x36a411["measureText"](_0xf98e03)["width"] / 0x2,
        _0x5c247f,
      );
      _0xf98e03 = 0x14;
      _0x633377 = _0x5c247f + 0x28;
      _0x2a5b19(_0x36a411, "Animal", "", _0xf98e03, _0x633377);
      ani = _0x370fcd["aniType"];
      var _0x3724b2 = _0x1b1b30(ani);
      if ((_0x3724b2 = _0x16cb24(_0x3724b2)))
        (_0x36a411["save"](),
          _0x36a411["drawImage"](
            _0x3724b2,
            _0xf98e03 + 0x82,
            _0x633377 - 0x1e,
            0x32,
            0x32,
          ),
          _0x36a411["restore"]());
      _0xf98e03 += 0xd2;
      _0x2a5b19(
        _0x36a411,
        "1v1\x20Wins",
        _0x370fcd["wins"],
        _0xf98e03,
        _0x633377,
      );
      _0x633377 += 0x28;
      _0xf98e03 = 0x14;
      _0x2a5b19(
        _0x36a411,
        _0x5b6c49 == _0x53a299 ? "Team" : "Kills",
        "",
        _0xf98e03,
        _0x633377,
      );
      if (_0x5b6c49 == _0x53a299) {
        _0x36a411["save"]();
        var _0x3724b2 = _0xf98e03 + 0x9b,
          _0x14faad = _0x633377 - 0x5;
        _0x36a411["fillStyle"] = _0x266c3f["teamColors"][_0x370fcd["teamID"]];
        _0x36a411["beginPath"]();
        _0x36a411["arc"](_0x3724b2, _0x14faad, 0xa, 0x0, 0x2 * Math["PI"]);
        _0x36a411["fill"]();
        _0x36a411["restore"]();
      }
      _0xf98e03 += 0xd2;
      _0x2a5b19(_0x36a411, "Rank", _0x370fcd["rank"], _0xf98e03, _0x633377);
      _0x5c247f += 0x64;
      _0x633377 = _0x5232f4(_0x370fcd, "Accept");
      _0x633377["yPos"] = _0x5c247f;
      _0x633377["update"] = function () {
        this["x"] = _0xfb08b / 0x2 - 0x8c;
        this["y"] = _0x41778c + this["yPos"] + 0xa;
      };
      _0x633377 = _0x5232f4(_0x370fcd, "Reject");
      _0x633377["yPos"] = _0x5c247f;
      _0x633377["update"] = function () {
        this["x"] = _0xfb08b / 0x2 - 0x28;
        this["y"] = _0x41778c + this["yPos"] + 0xa;
      };
      _0x370fcd = _0x5232f4(_0x370fcd, "Ignore");
      _0x370fcd["yPos"] = _0x5c247f;
      _0x370fcd["update"] = function () {
        this["x"] = _0xfb08b / 0x2 + 0x3c;
        this["y"] = _0x41778c + this["yPos"] + 0xa;
      };
      _0x5c247f += 0x50;
    }
  }
}
function _0x5232f4(_0x44127b, _0x10aee0) {
  for (i = 0x0; i < _0x266c3f["interfaceButtons"]["length"]; i++)
    if (
      ((_0x4eebaa = _0x266c3f["interfaceButtons"][i]),
      _0x4eebaa["reqID"] == _0x44127b["id"] && _0x4eebaa["label"] == _0x10aee0)
    )
      return _0x4eebaa;
  var _0x4eebaa = new _0x457911(0x0, 0x0, 0x50, 0x28, _0x10aee0, 0x14);
  _0x4eebaa["reqID"] = _0x44127b["id"];
  _0x4eebaa["reqAction"] = _0x4eebaa["onClick"] = function () {
    this["isHighLighted"] = !0x1;
    var _0x44127b = 0x0;
    switch (this["label"]) {
      case "Accept":
        _0x44127b = 0x1;
        break;
      case "Reject":
        _0x44127b = 0x0;
        break;
      case "Ignore":
        _0x44127b = 0x2;
    }
    var _0x10aee0 = new _0x41d505(0x3);
    _0x10aee0["writeUInt8"](0x35);
    _0x10aee0["writeUInt8"](_0x44127b);
    _0x10aee0["writeUInt8"](this["reqID"]);
    _0x258aef(_0x10aee0);
  };
  _0x4eebaa["onInterfaceReset"] = function () {
    this["isVisible"] = !0x0;
  };
  _0x4eebaa["isVisible"] = !0x0;
  _0x266c3f["interfaceButtons"]["push"](_0x4eebaa);
  return _0x4eebaa;
}
function _0xae425f() {
  if (null != _0x266c3f && null != _0x266c3f["interfaceButtons"])
    for (d = 0x0; d < _0x266c3f["interfaceButtons"]["length"]; d++) {
      var _0x421c06 = _0x266c3f["interfaceButtons"][d];
      if (void 0x0 !== _0x421c06["reqID"]) {
        var _0x57332d = !0x0,
          _0x2c4adb = !0x1;
        for (r = 0x0; r < _0x2c0613["length"]; r++)
          if (_0x2c0613[r]["id"] == _0x421c06["reqID"]) {
            _0x2c4adb = !0x0;
            break;
          }
        _0x2c4adb || (_0x57332d = !0x1);
        if (!_0x57332d || _0x23de42)
          ((_0x421c06 = _0x266c3f["interfaceButtons"]["indexOf"](_0x421c06)),
            -0x1 != _0x421c06 &&
              _0x266c3f["interfaceButtons"]["splice"](_0x421c06, 0x1));
      }
    }
}
var _0x2ef566 = 0xa * _0xde5f68,
  _0x6c0b3a = 0xf * _0xde5f68,
  _0x35a699 = !0x1,
  _0x4ee09c = "",
  _0xad405a = "",
  _0x259ee6 = null,
  _0x80e53d = "";
function _0x2ed4f2() {
  var _0x157380 = "" + _0xad405a;
  0x0 == _0x157380["lenght"] && (_0x157380 = "mope.io");
  _0x157380 =
    (_0x35a699 ? "\x20ALL\x20TIME\x20" : "") +
    "1v1 Pro: " +
    _0x157380 +
    " (WINS: " +
    _0x4ee09c +
    ") SINCE " +
    _0x80e53d;
  null == _0x259ee6
    ? ((_0x259ee6 = new _0x75b278(0x14, "#FFFFFF")),
      (_0x259ee6["strokeW"] = 0x2),
      (_0x259ee6["multiLine"] = !0x0),
      (_0x259ee6["renderScale"] = 0x2),
      _0x259ee6["setText"](_0x157380),
      (_0x259ee6["setPos"] = function (_0x38aeda, _0x5709cf) {
        this["x"] += _0x38aeda / 0x2;
      }))
    : (_0x259ee6["setFontSize"](0x14),
      _0x259ee6["setText"](_0x157380),
      (_0x259ee6["setPos"] = function (_0x2bcc59, _0x3d0e58) {
        this["x"] += _0x2bcc59 / 0x2;
      }));
}
function _0x4ba281() {
  null != _0x259ee6 &&
    ((_0x259ee6["x"] = _0x2ef566),
    (_0x259ee6["y"] = _0x6c0b3a),
    _0x259ee6["draw"]());
}
var _0x4cd0d0 = !0x1,
  _0x248792 = 0x64,
  _0x1f5e93 = 0x65;
function _0x5283c6() {
  _0x3f8c51(_0x248792);
}
var _0x408b50 = null;
function _0x1df2e5(_0x3fc4f1) {
  _0x408b50 = _0x3fc4f1;
  console["log"]("Getting\x20best\x20br\x20server...");
  _0x3f8c51(_0x1f5e93);
}
function _0x3f8c51(_0x59b942) {
  var _0x3dd12c =
      "https:" === window["location"]["protocol"] ? "wss://" : "ws://",
    _0x863a5f = new WebSocket(
      _0x3dd12c + "45.77.216.41:" + ("wss://" == _0x3dd12c ? 0x1d4d : 0x1d4c),
    );
  _0x863a5f["binaryType"] = "arraybuffer";
  _0x863a5f["onopen"] = function () {
    var _0x3dd12c = new _0x41d505(0x1);
    _0x3dd12c["writeUInt8"](_0x59b942);
    _0x863a5f["send"](_0x3dd12c["dataView"]["buffer"]);
  };
  _0x863a5f["onmessage"] = function (_0x53b131) {
    _0x53b131 = new _0x599392(new DataView(_0x53b131["data"]));
    var _0x3dd12c = _0x53b131["readUInt8"]();
    switch (_0x3dd12c) {
      case _0x248792:
        _0x215321(_0x53b131);
        break;
      case _0x1f5e93:
        _0x580b6e(_0x53b131);
        break;
      default:
        console["log"]("Unknown master server msg type " + _0x3dd12c);
    }
  };
  _0x863a5f["onerror"] = function (_0x5bab88) {
    console["log"]("MasterServer:\x20error\x20connecting!");
  };
  _0x863a5f["onclose"] = function (_0x571780) {};
}
function _0x215321(_0x291a8a) {
  _0x4cd0d0 = !0x0;
  var _0x47eb98 = _0x291a8a["readUInt32"]();
  console["log"](
    "MasterServer\x20got\x20server\x20stats!\x20" +
      _0x47eb98 +
      "\x20total\x20players\x20online!",
  );
  _0x1a6044["setText"](_0x5cf4cf(_0x47eb98) + "\x20players");
  for (
    var _0x47eb98 = _0x291a8a["readUInt16"](), _0x1473c4 = 0x0;
    _0x1473c4 < _0x47eb98;
    _0x1473c4++
  )
    for (
      var _0x55c1d0 = _0x29fb44(_0x291a8a["readUInt32"]()),
        _0x129fcf = _0x291a8a["readUInt16"](),
        _0x474bcb = _0x291a8a["readUInt8"](),
        _0x3e4d69 = _0x291a8a["readUInt8"](),
        _0x3eb77f = 0x0;
      _0x3eb77f < _0xb7738e["length"];
      _0x3eb77f++
    )
      if (_0xb7738e[_0x3eb77f]["ip"] == _0x55c1d0) {
        _0x55c1d0 = _0xb7738e[_0x3eb77f];
        _0x55c1d0["playersCount"] = 0xea60 == _0x129fcf ? -0x1 : _0x129fcf;
        _0x55c1d0["gameMode"] = _0x474bcb;
        _0x55c1d0["BR_waitingForPlayers"] = _0x3e4d69;
        break;
      }
  _0xbb6f54();
  _0x21b6f2();
}
function _0x580b6e(_0x36c8b6) {
  var _0x3d9d85 = _0x36c8b6["readUInt32"]();
  _0x36c8b6 = 0x0 == _0x3d9d85;
  _0x3d9d85 = _0x29fb44(_0x3d9d85);
  console["log"]("Got new BEST BR server! " + _0x3d9d85);
  null != _0x408b50 && _0x408b50(_0x3d9d85, _0x36c8b6);
}
_0x5283c6();
var _0x1d5d0f = ["Team Mode", "Wild Mope"],
  _0x1d6bb0 = !0x1,
  _0xb5d96a = !0x1,
  _0x46e712,
  _0x133ae6 = [],
  _0x9a589f = null,
  _0x3cf3f0 = null,
  _0xe3f68b = function (_0x37527b) {
    this["serverObj"] = _0x37527b;
    this["testWs"] = new WebSocket(
      ("https:" === window["location"]["protocol"] ? "wss://" : "ws://") +
        this["serverObj"]["serverConnURL"] +
        ":2000",
    );
    this["startT"] = +new Date();
    this["testWs"]["binaryType"] = "arraybuffer";
    var _0x3bd3bf = this;
    this["pingsDelayMsTot"] = this["pingsRec"] = 0x0;
    this["testWs"]["onopen"] = function () {
      _0x3bd3bf["sendPing"]();
    };
    this["sendPing"] = function () {
      var _0x37527b = new _0x41d505(0x1);
      _0x37527b["writeUInt8"](0xff);
      _0x3bd3bf["testWs"]["send"](_0x37527b["dataView"]["buffer"]);
      this["startT"] = +new Date();
    };
    this["testWs"]["onmessage"] = function (_0x3355c3) {
      _0x3355c3 = new _0x599392(new DataView(_0x3355c3["data"]));
      0xff == _0x3355c3["readUInt8"]() &&
        ((_0x3355c3 = +new Date() - _0x3bd3bf["startT"]),
        (_0x3bd3bf["pingsRec"] += 0x1),
        (_0x3bd3bf["pingsDelayMsTot"] += _0x3355c3),
        0x3 <= _0x3bd3bf["pingsRec"]
          ? ((_0x3bd3bf["serverObj"]["ping"] =
              _0x3bd3bf["pingsDelayMsTot"] / _0x3bd3bf["pingsRec"]),
            _0x3bd3bf["testWs"]["close"](),
            _0x25ea92(_0x3bd3bf))
          : _0x3bd3bf["sendPing"]());
    };
    this["testWs"]["onerror"] = function (_0x3d7a68) {
      console["log"](
        "TestWS: error connecting to server " +
          _0x3bd3bf["serverObj"]["name"] +
          " IP " +
          _0x3bd3bf["serverObj"]["ip"] +
          _0x3d7a68,
      );
    };
    this["testWs"]["onclose"] = function (_0x114b57) {};
  };
function _0x120c29(_0x2b0fbf) {
  if (!_0x1d6bb0) {
    _0x3cf3f0 = _0x2b0fbf;
    _0x1d6bb0 = !0x0;
    _0x9a589f = _0x139312;
    for (var _0x45b48a in _0x2fc7b8)
      _0x2fc7b8["hasOwnProperty"](_0x45b48a) &&
        0x0 < _0x2fc7b8[_0x45b48a]["length"] &&
        !_0x5f433c(_0x45b48a) &&
        _0x133ae6["push"](new _0xe3f68b(_0x2fc7b8[_0x45b48a][0x0]));
    _0x46e712 = setTimeout(function () {
      for (var _0x2b0fbf = 0x0; _0x2b0fbf < _0x133ae6["length"]; _0x2b0fbf++)
        _0x133ae6[_0x2b0fbf]["testWs"]["close"]();
      _0x22ef54();
    }, 0x4b0);
  }
}
function _0x25ea92(_0x13effe) {
  _0x13effe["serverObj"]["ping"] < _0x9a589f["ping"] &&
    (_0x9a589f = _0x13effe["serverObj"]);
  _0x13effe = _0x133ae6["indexOf"](_0x13effe);
  -0x1 != _0x13effe && _0x133ae6["splice"](_0x13effe, 0x1);
  0x0 == _0x133ae6["length"] &&
    (_0x46e712 && clearTimeout(_0x46e712), _0x22ef54());
}
function _0x22ef54() {
  _0x1d6bb0 && (_0xb5d96a = !0x0);
  _0x1d6bb0 = !0x1;
  console["log"](
    "@@@@  Fastest region is " +
      _0x9a589f["region"] +
      " with ping " +
      _0x9a589f["ping"] +
      "ms ",
  );
  _0x79ddce = _0x9a589f["region"];
  _0x3cf3f0();
}
function _0x5f433c(_0x22162d) {
  for (var _0x19d10c = 0x0; _0x19d10c <= _0x1d5d0f["length"]; _0x19d10c++)
    if (_0x1d5d0f[_0x19d10c] == _0x22162d) return !0x0;
  return !0x1;
}
var _0xb7738e = [],
  _0x3cdad0 = [],
  _0x2fc7b8 = {};
function _0x56e08f(_0x15d8c6) {
  _0x3cdad0["push"](_0x15d8c6);
  _0x2fc7b8[_0x15d8c6] = [];
}
_0x6e35cf["prototype"] = {
  name: "Server",
  ip: "0.0.0.0",
  serverConnURL: "0.0.0.0",
  region: "",
  playersCount: -0x2,
  gameMode: 0x0,
  BR_waitingForPlayers: !0x1,
  ping: 0x2710,
  domOptionIndex: 0x0,
  getServerListString: function () {
    var _0x255987 = "";
    0x2 == this["gameMode"] &&
      (_0x255987 = this["BR_waitingForPlayers"]
        ? "\x20-STARTING\x20NEW\x20GAME"
        : " -GAME IN PROGRESS");
    return (
      this["name"] +
      "\x20[" +
      (0x0 > this["playersCount"] ? "..." : this["playersCount"]) +
      " players " +
      (this["playersCount"] >= _0x26823f ? "-FULL!" : "") +
      "]" +
      _0x255987
    );
  },
};
function _0x6e35cf(_0x231d4c, _0x8b21dd, _0x51b5ed) {
  this["name"] = _0x231d4c;
  this["serverConnURL"] = this["ip"] = _0x8b21dd;
  this["region"] = _0x51b5ed;
}
function _0x495cc2(_0x2715dd, _0x31188e, _0x4da3c6) {
  _0x2715dd = new _0x6e35cf(_0x2715dd, _0x31188e, _0x4da3c6);
  _0xb7738e["push"](_0x2715dd);
  _0x4da3c6 in _0x2fc7b8 || _0x56e08f(_0x4da3c6);
  _0x2fc7b8[_0x4da3c6]["push"](_0x2715dd);
  return _0x2715dd;
}
function _0x46eb5a() {
  _0xb7738e = [];
  _0x3cdad0 = [];
  _0x2fc7b8 = {};
  if (_0xae7438) _0x495cc2("EXPERIMENTAL", "127.0.0.1", "EXPERIMENTAL");
  else if (_0x1e8282) {
    var _0x1b803f = "Mope Beta";
    _0x495cc2("Mope Beta 1", "45.76.11.35", _0x1b803f);
    _0x495cc2("Mope Beta 2", "149.28.48.20", _0x1b803f);
    _0x495cc2("Mope Beta 3", "144.202.60.26", _0x1b803f);
  } else
    ((_0x1b803f = "USA-East"),
      _0x495cc2("USA 1", "149.28.118.240", _0x1b803f),
      _0x495cc2("USA 2", "45.76.31.141", _0x1b803f),
      _0x495cc2("USA 3", "207.148.10.110", _0x1b803f),
      _0x495cc2("USA 4", "149.28.116.164", _0x1b803f),
      _0x495cc2("USA 5", "207.148.15.67", _0x1b803f),
      _0x495cc2("USA 6", "149.28.112.152", _0x1b803f),
      _0x495cc2("USA 7", "149.28.116.61", _0x1b803f),
      (_0x1b803f = "USA-West"),
      _0x495cc2("USA W 1", "45.63.87.103", _0x1b803f),
      _0x495cc2("USA W 2", "45.32.137.149", _0x1b803f),
      _0x495cc2("USA W 3", "45.76.67.64", _0x1b803f),
      _0x495cc2("USA\x20W\x204", "45.63.51.60", _0x1b803f),
      _0x495cc2("USA\x20W\x205", "45.32.228.141", _0x1b803f),
      (_0x1b803f = "Brazil/ USA-South"),
      _0x495cc2("USA S 1", "108.61.224.165", _0x1b803f),
      _0x495cc2("USA S 2", "107.191.55.233", _0x1b803f),
      _0x495cc2("USA S 3", "45.32.198.173", _0x1b803f),
      _0x495cc2("USA S 4", "104.238.147.152", _0x1b803f),
      (_0x1b803f = "Europe"),
      _0x495cc2("Europe 1", "45.77.88.81", _0x1b803f),
      _0x495cc2("Europe 2", "104.238.170.8", _0x1b803f),
      _0x495cc2("Europe 3", "45.76.129.33", _0x1b803f),
      _0x495cc2("Europe 4", "45.76.134.74", _0x1b803f),
      _0x495cc2("Europe 5", "45.76.135.33", _0x1b803f),
      (_0x1b803f = "Russia"),
      _0x495cc2("Russia\x201", "45.32.152.68", _0x1b803f),
      _0x495cc2("Russia 2", "45.32.156.214", _0x1b803f),
      _0x495cc2("Russia\x203", "45.32.154.83", _0x1b803f),
      _0x495cc2("Russia 4", "104.238.159.143", _0x1b803f),
      _0x495cc2("Russia 5", "45.32.144.28", _0x1b803f),
      _0x495cc2("Russia 6", "185.92.221.137", _0x1b803f),
      (_0x1b803f = "Asia/Australia"),
      _0x495cc2("Asia 1", "45.63.28.66", _0x1b803f),
      _0x495cc2("Asia 2", "45.76.112.176", _0x1b803f),
      _0x495cc2("Asia 3", "45.32.101.8", _0x1b803f));
  _0x79ddce = _0xae7438
    ? _0x3cdad0[0x0]
    : _0x3cdad0[
        _0xd9f155(0x0, Math["max"](0x0, _0x3cdad0["length"] - 0x1 - 0x1))
      ];
  _0x5594fe = 0x0;
  _0x139312 = _0x2fc7b8[_0x79ddce][_0x5594fe];
  _0x79ddce = _0x139312["region"];
}
_0x46eb5a();
var _0x79ddce = _0xae7438
    ? _0x3cdad0[0x0]
    : _0x3cdad0[
        _0xd9f155(0x0, Math["max"](0x0, _0x3cdad0["length"] - 0x1 - 0x1))
      ],
  _0x5594fe = 0x0,
  _0x139312 = _0x2fc7b8[_0x79ddce][_0x5594fe],
  _0x79ddce = _0x139312["region"];
function _0x497d45() {
  _0xb5d96a
    ? _0x385466()
    : _0x1d6bb0 ||
      _0x120c29(function () {
        _0x385466();
      });
}
var holerad = 0x190,
  _0x26823f = 0x1f4;
function _0x385466() {
  console["log"]("Joining best server...");
  var _0xbbb4f2 = _0x2fc7b8[_0x79ddce]["slice"]();
  _0xbbb4f2["sort"](function (_0x392726, _0x1da48d) {
    return _0x392726["playersCount"] < _0x1da48d["playersCount"]
      ? 0x1
      : _0x392726["playersCount"] > _0x1da48d["playersCount"]
        ? -0x1
        : 0x0;
  });
  for (
    var _0x313831 = !0x1, _0x145ad4 = !0x0, _0x5cc2b5 = 0x0;
    _0x5cc2b5 < _0xbbb4f2["length"];
    _0x5cc2b5++
  ) {
    var _0x3cfe9f = _0xbbb4f2[_0x5cc2b5];
    _0x3cfe9f["playersCount"] < _0x26823f &&
      0x0 <= _0x3cfe9f["playersCount"] &&
      (_0x145ad4 = !0x1);
    if (
      _0x3cfe9f["playersCount"] < holerad &&
      0x0 <= _0x3cfe9f["playersCount"]
    ) {
      _0x139312 = _0x3cfe9f;
      _0x5594fe = _0x2fc7b8[_0x79ddce]["indexOf"](_0x139312);
      _0x313831 = !0x0;
      break;
    }
  }
  if (!_0x313831)
    if (_0x145ad4 && _0x4cd0d0)
      for (
        _0x4cd0d0
          ? console["log"](
              "All servers in region " +
                _0x79ddce +
                " are full/offline! Picking random server...",
            )
          : console["log"](
              "Error\x20loading\x20server\x20player\x20counts\x20from\x20master\x20server!\x20Picking\x20random\x20server...",
            ),
          _0x145ad4 = !0x0,
          _0x5cc2b5 = 0x0;
        _0x5cc2b5 < _0xb7738e["length"];
        _0x5cc2b5++
      ) {
        if (_0xb7738e[_0x5cc2b5]["playersCount"] < _0x26823f) {
          _0x139312 = _0xb7738e[_0x5cc2b5];
          _0x5594fe = _0x2fc7b8[_0x139312["region"]]["indexOf"](_0x139312);
          _0x79ddce = _0x139312["region"];
          break;
        }
      }
    else
      ((_0x139312 = _0xbbb4f2[_0xd9f155(0x0, _0xbbb4f2["length"] - 0x1)]),
        (_0x5594fe = _0xbbb4f2["indexOf"](_0x139312)));
  _0x29abab(_0x139312);
}
var _0x24d1cc,
  _0x35a49b = 0x0,
  _0x5be5bc = null;
function _0x11dd87(_0x33511f) {
  for (var _0x109909 = 0x0; _0x109909 < _0xb7738e["length"]; _0x109909++) {
    var _0xd3f1c2 = _0xb7738e[_0x109909];
    if (_0xd3f1c2["ip"] == _0x33511f) return _0xd3f1c2;
  }
  return null;
}
function _0x24737f(_0x52e28d, _0x197b2b) {
  _0x197b2b = void 0x0 === _0x197b2b ? !0x1 : _0x197b2b;
  console["log"]("connecting to server of IP: " + _0x52e28d);
  var _0x32d3bb = _0x11dd87(_0x52e28d);
  null == _0x32d3bb &&
    (console["log"]("No client server DEF exists for server IP " + _0x52e28d),
    _0x495cc2("Unknown\x20server", _0x52e28d, "Unknown servers"));
  _0x29abab(_0x32d3bb, _0x197b2b);
}
function _0x1b7e2b() {
  _0x46eb5a();
  _0x5283c6();
}
function _0x327882() {
  _0xbb6f54();
  _0x21b6f2();
  _0x1f4203();
}
var _0x460270 = !0x1;
function _0x29abab(_0x313d8e, _0x24f0c4) {
  _0x460270 = void 0x0 === _0x24f0c4 ? !0x1 : _0x24f0c4;
  _0x139312 = _0x313d8e;
  _0x79ddce = _0x313d8e["region"];
  _0x5594fe = _0x2fc7b8[_0x313d8e["region"]]["indexOf"](_0x313d8e);
  _0x327882();
  _0x5e3dc3() && ((theWs = _0x33e14a), (_0x33e14a = null), theWs["close"]());
  _0x313d8e == _0x5be5bc
    ? 0x1 < _0x35a49b &&
      (console["log"]("too many fails, trying next server"),
      (_0x5594fe += 0x1),
      _0x5594fe > _0x2fc7b8[_0x79ddce]["length"] - 0x1 && (_0x5594fe = 0x0),
      (_0x139312 = _0xb7738e[_0x5594fe]),
      (_0x79ddce = _0x139312["region"]),
      _0x1f4203())
    : ((_0x35a49b = 0x0), (_0x5be5bc = _0x313d8e));
  _0x5c6721 = !0x1;
  document["getElementById"]("connecting")["style"]["visibility"] = "visible";
  document["getElementById"]("txtServer")["innerHTML"] =
    "(" + _0x139312["name"] + ")";
  var _0x5c02f0 =
      "https:" === window["location"]["protocol"] ? "wss://" : "ws://",
    _0x5c02f0 =
      _0x5c02f0 +
      _0x139312["serverConnURL"] +
      ":" +
      ("wss://" == _0x5c02f0 ? 0x1b6d : 2000);
  console["log"](
    "Connecting to " + _0x139312["name"] + "\x20(" + _0x5c02f0 + ")...",
  );
  _0x33e14a = new WebSocket(_0x5c02f0);
  _0x33e14a["binaryType"] = "arraybuffer";
  _0x33e14a["onopen"] = function () {
    var _0x313d8e = new _0x41d505(0x5);
    _0x313d8e["writeUInt8"](MsgFirstConnect);
    _0x313d8e["writeUInt32"](0x3b7e0f8c);
    _0x258aef(_0x313d8e);
    _0x35a49b = 0x0;
    document["getElementById"]("startMenu")["style"]["visibility"] = "visible";
    document["getElementById"]("connecting")["style"]["visibility"] = "hidden";
  };
  _0x33e14a["onmessage"] = function (_0x25fba0) {
    _0x3c5a80(new DataView(_0x25fba0["data"]));
  };
  _0x33e14a["onclose"] = function (_0x4218a1) {
    this == _0x33e14a &&
      ((_0x35a49b += 0x1),
      (_0x519229 = _0x8723f2 = _0x2ee6b1 = !0x1),
      _0x5c6721 ||
        ((_0x24d1cc = setTimeout(function () {
          _0x29abab(_0x313d8e);
        }, 0x7d0)),
        (document["getElementById"]("connecting")["style"]["visibility"] =
          "visible")));
  };
  _0x33e14a["onerror"] = function () {
    console["log"]("socket error!");
  };
}
_0x497d45();
document["getElementById"]("serverSelect")["onchange"] = _0xc07051;
function _0xc07051() {
  _0x5594fe = document["getElementById"]("serverSelect")["selectedIndex"] - 0x1;
  _0x139312 = _0x2fc7b8[_0x79ddce][_0x5594fe];
  _0x1f4203();
  console["log"]("Server changed to " + _0x139312["name"] + "...");
  _0x5e3dc3() && _0x33e14a["close"]();
  document["getElementById"]("spawnXpLabel")["style"]["opacity"] = 0x0;
  partyLinkKey = partyLinkIP = null;
  _0x29abab(_0x139312);
}
document["getElementById"]("regionSelect")["onchange"] = _0x20261c;
function _0x20261c() {
  console["log"]("Region changed...");
  var _0x2db2cf =
    document["getElementById"]("regionSelect")["selectedIndex"] - 0x1;
  _0x79ddce = _0x3cdad0[_0x2db2cf];
  console["log"](_0x79ddce);
  _0x5e3dc3() && _0x33e14a["close"]();
  document["getElementById"]("spawnXpLabel")["style"]["opacity"] = 0x0;
  _0x385466();
}
function _0x1f4203() {
  document["getElementById"]("serverSelect")["selectedIndex"] = _0x5594fe + 0x1;
}
function _0x21b6f2() {
  var _0x2f6af8 = document["getElementById"]("serverSelect");
  if (_0x2f6af8)
    for (; _0x2f6af8["lastChild"]; )
      _0x2f6af8["removeChild"](_0x2f6af8["lastChild"]);
  var _0x12c89b = document["createElement"]("option");
  _0x12c89b["text"] = "Choose\x20a\x20server:";
  _0x12c89b["disabled"] = !0x0;
  _0x2f6af8["add"](_0x12c89b);
  for (
    var _0xb0b497 = -0x1, _0x59942e = _0x2fc7b8[_0x79ddce], _0x782bb3 = 0x0;
    _0x782bb3 < _0x59942e["length"];
    _0x782bb3++
  ) {
    var _0x23b13c = _0x59942e[_0x782bb3],
      _0x12c89b = document["createElement"]("option");
    _0x12c89b["text"] = _0x23b13c["getServerListString"]();
    _0x23b13c["ip"] == _0x139312["ip"] && (_0xb0b497 = _0x782bb3);
    _0x2f6af8["add"](_0x12c89b);
  }
  -0x1 == _0xb0b497 && (_0xb0b497 = 0x0);
  _0x2f6af8["selectedIndex"] = _0xb0b497 + 0x1;
}
function _0xbb6f54() {
  var _0x18d25d = document["getElementById"]("regionSelect");
  if (_0x18d25d)
    for (; _0x18d25d["lastChild"]; )
      _0x18d25d["removeChild"](_0x18d25d["lastChild"]);
  var _0xe92279 = document["createElement"]("option");
  _0xe92279["text"] = "Choose\x20a\x20region:";
  _0xe92279["disabled"] = !0x0;
  _0x18d25d["add"](_0xe92279);
  for (
    var _0x5cb715 = -0x1, _0x16063e = 0x0;
    _0x16063e < _0x3cdad0["length"];
    _0x16063e++
  ) {
    for (
      var _0x5b119d = _0x3cdad0[_0x16063e],
        _0xe92279 = _0x2fc7b8[_0x5b119d],
        _0x2f725d = 0x0,
        _0x19290b = 0x0;
      _0x19290b < _0xe92279["length"];
      _0x19290b++
    )
      _0x2f725d +=
        0x0 <= _0xe92279[_0x19290b]["playersCount"]
          ? _0xe92279[_0x19290b]["playersCount"]
          : 0x0;
    _0xe92279 = document["createElement"]("option");
    _0xe92279["text"] = _0x5b119d + "\x20[" + _0x2f725d + " players ]";
    _0x5b119d == _0x79ddce && (_0x5cb715 = _0x16063e);
    _0x18d25d["add"](_0xe92279);
  }
  -0x1 == _0x5cb715 && (_0x5cb715 = 0x0);
  _0x18d25d["selectedIndex"] = _0x5cb715 + 0x1;
}
function _0x2370be() {
  _0x236806();
  _0x2ee6b1 = !0x0;
  _0x175c21 ||
    (document["getElementById"]("onconnectDiv")["style"]["visibility"] =
      "visible");
  _0x175c21 = !0x0;
  _0x5e9ebc(!0x0);
  _0x460270 && _0x13ee44();
}
function _0x205568() {
  _0x5e9ebc(!0x0);
  _0x36d45a(!0x0);
}
function _0x861d0a(_0x4e2550) {
  this["animStep"] = 0x1;
  this["animStartT"] = _0x2d5a16;
  this["animDur"] = 0xbb8;
  this["timedOut"] = !0x1;
  this["xShift"] = _0x2c2f26(-0xa, 0xa);
  this["yShift"] = _0x2c2f26(-0xa, 0xa);
  this["anlgeShift"] = _0x2c2f26(-0xa, 0xa);
  this["text"] = new _0x75b278(0x10, "white");
  this["text"]["setText"](
    (0x0 <= _0x4e2550 ? "+\x20" : "") + _0x175e98(_0x4e2550) + " XP",
  );
  this["textFontSz"] = 0x1e;
  var _0x30e8b9 = "white";
  0x2710 < _0x4e2550 &&
    ((_0x30e8b9 = "#c7b753"),
    (this["textFontSz"] = 0x28),
    (this["animDur"] += 0x3e8));
  0x186a0 < _0x4e2550 &&
    ((_0x30e8b9 = "#fdca5b"),
    (this["textFontSz"] = 0x2d),
    (this["animDur"] += 0x7d0));
  0xf4240 < _0x4e2550 &&
    ((_0x30e8b9 = "#c7b753"),
    (this["textFontSz"] = 0x33),
    (this["animDur"] += 0x7d0));
  0x0 > _0x4e2550 && ((_0x30e8b9 = "#c65f59"), (this["animDur"] += 0x7d0));
  this["text"]["setColor"](_0x30e8b9);
  this["draw"] = function () {
    if (!_0x551c84) {
      var _0x4e2550 = _0xa9d555(
        (_0x2d5a16 - this["animStartT"]) / this["animDur"],
        0x0,
        0x1,
      );
      _0x5cf09b["save"]();
      _0x5cf09b["translate"](
        _0xfb08b / 0x2,
        _0x4b09d5 - 0x55 * _0x35e2ae + -0x96 * _0x4e2550 * _0x35e2ae,
      );
      _0x5cf09b["rotate"](_0x52a3b5(this["anlgeShift"] * _0x4e2550));
      _0x5cf09b["globalAlpha"] = 0x1 - _0x4e2550;
      this["text"]["setFontSize"](this["textFontSz"] * _0x35e2ae);
      this["text"]["x"] = 0x0;
      this["text"]["y"] = 0x0;
      this["text"]["draw"]();
      _0x5cf09b["restore"]();
      _0x2d5a16 >= this["animStartT"] + this["animDur"] &&
        (this["timedOut"] = !0x0);
    }
  };
}
function _0x84b769(_0x531d48, _0x4490a2, _0x220b97, _0xb45cdd) {
  this["animStep"] = 0x1;
  this["animStartT"] = _0x2d5a16;
  this["timedOut"] = !0x1;
  this["xShift"] = _0x2c2f26(-0xa, 0xa);
  this["yShift"] = _0x2c2f26(-0xa, 0xa);
  this["anlgeShift"] = _0x2c2f26(-0xa, 0xa);
  this["text"] = new _0x75b278(_0x4490a2, _0x220b97);
  this["text"]["setText"](_0x531d48);
  this["textFontSz"] = _0x4490a2;
  this["animDur"] = _0xb45cdd;
  this["text"]["setColor"](_0x220b97);
  this["draw"] = function () {
    if (!_0x551c84) {
      var _0x531d48 = _0xa9d555(
        (_0x2d5a16 - this["animStartT"]) / this["animDur"],
        0x0,
        0x1,
      );
      _0x5cf09b["save"]();
      _0x5cf09b["translate"](
        _0xfb08b / 0x2,
        _0x4b09d5 - 0x55 * _0x35e2ae + -0x96 * _0x531d48 * _0x35e2ae,
      );
      _0x5cf09b["globalAlpha"] = 0x1 - _0x531d48;
      this["text"]["setFontSize"](this["textFontSz"] * _0x35e2ae);
      this["text"]["x"] = 0x0;
      this["text"]["y"] = 0x0;
      this["text"]["draw"]();
      _0x5cf09b["restore"]();
      _0x2d5a16 >= this["animStartT"] + this["animDur"] &&
        (this["timedOut"] = !0x0);
    }
  };
}
function _0x3f4ff5() {
  var _0x30be9d = _0x284cb6 && 0x1f4 > _0xd917b2 ? 1.4 : 0x1;
  _0x48df68["w"] = _0x48df68["h"] = 0xc8 * _0x35e2ae * _0x30be9d;
  _0x4b060d["w"] = _0x4b060d["h"] = 0xc8 * _0x35e2ae * _0x30be9d;
  _0x426a49["w"] = _0x426a49["h"] = 0xc8 * _0x35e2ae * _0x30be9d;
  _0x12ec0f["w"] = 0x3c * _0xde5f68 * _0x30be9d;
  _0x12ec0f["h"] = 0x1e * _0xde5f68 * _0x30be9d;
  _0x48df68["x"] = 0x19 * _0xde5f68 * _0x30be9d + _0x48df68["w"] / 0x2;
  _0x48df68["y"] = _0x4b09d5 - (0x28 * _0xde5f68 + _0x48df68["w"] / 0x2);
  _0x5d0708 && (_0x48df68["x"] = _0xfb08b - _0x48df68["x"]);
  _0x4b060d["x"] = _0x48df68["x"];
  _0x4b060d["y"] = _0x284cb6
    ? _0x48df68["y"] -
      (0xa * _0xde5f68 * _0x30be9d +
        _0x4b060d["w"] / 0x2 +
        _0x48df68["w"] / 0x2)
    : _0x48df68["y"];
  _0x426a49["x"] = _0x48df68["x"];
  _0x426a49["y"] =
    _0x4b060d["y"] -
    (0xa * _0xde5f68 * _0x30be9d + _0x426a49["w"] / 0x2 + _0x4b060d["w"] / 0x2);
  _0x12ec0f["x"] = Math["min"](
    _0xfb08b / 0x2 + 0x64 * _0xde5f68 * _0x30be9d,
    0.8 * _0xfb08b,
  );
  _0x12ec0f["y"] = 0xf * _0xde5f68 + _0x12ec0f["h"] / 0x2;
  _0x2e9655["setPosAndSize"](
    _0x12ec0f["x"] - (_0x12ec0f["w"] / 0x2 + 0xa * _0xde5f68 * _0x30be9d),
    _0x12ec0f["y"],
    0x3c * _0xde5f68 * _0x30be9d,
    0x1e * _0xde5f68 * _0x30be9d,
    0x1,
    0.5,
  );
  _0x2a830b["setPosAndSize"](
    _0x2e9655["x"],
    _0x2e9655["y"] + _0x2e9655["h"] / 0x2 + 0xa * _0xde5f68 * _0x30be9d,
    0x3c * _0xde5f68 * _0x30be9d,
    0x1e * _0xde5f68 * _0x30be9d,
    0.5,
    0x0,
  );
  for (_0x30be9d = 0x0; _0x30be9d < _0x32c085["length"]; _0x30be9d++)
    _0x32c085[_0x30be9d]["visible"] = _0x284cb6;
  _0x4b060d["visible"] = !0x0;
  _0x426a49["visible"] = !0x0;
  _0x2e9655["visible"] = _0x2e9655["touchEnabled"] = _0x284cb6;
  _0x2a830b["visible"] = _0x2a830b["touchEnabled"] = _0x284cb6 && _0xae7438;
}
_0x47658d["addEventListener"]("gesturestart", function (_0x200bff) {
  _0x200bff["preventDefault"]();
});
function _0x57b8ef() {
  for (var _0x948d12 = 0x0; _0x948d12 < _0x32c085["length"]; _0x948d12++) {
    var _0x1e5668 = _0x32c085[_0x948d12];
    _0x1e5668["pressed"] = !0x1;
    _0x1e5668["pressedTouchID"] = -0x1;
  }
  _0x1eb484 = !0x1;
}
_0x47658d["ontouchstart"] = function (_0x4f8a31) {
  resetAfk();
  0x1 == _0x4f8a31["touches"]["length"] &&
    (console["log"]("Resetting all buttons (joytick bug fix)"), _0x57b8ef());
  if (_0x8723f2) {
    for (
      var _0x2dad9c = 0x0;
      _0x2dad9c < _0x4f8a31["changedTouches"]["length"];
      _0x2dad9c++
    )
      for (
        var _0x134945 = _0x4f8a31["changedTouches"][_0x2dad9c], _0x47b309 = 0x0;
        _0x47b309 < _0x32c085["length"];
        _0x47b309++
      ) {
        var _0x4f4fe8 = _0x32c085[_0x47b309];
        if (
          _0x4f4fe8["testPosHitsButton"](
            _0x134945["clientX"] * _0xde5f68,
            _0x134945["clientY"] * _0xde5f68,
          ) &&
          !_0x4f4fe8["pressed"] &&
          _0x4f4fe8["touchEnabled"]
        ) {
          _0x4f8a31["preventDefault"]();
          _0x4f4fe8["pressed"] = !0x0;
          _0x4f4fe8["pressedTouchID"] = _0x134945["identifier"];
          _0x4f4fe8["onButtonTouchStart"]();
          return;
        }
      }
    _0x1a1b0d || _0x1eb484
      ? ((_0xac9da4 = _0x4f8a31["touches"][0x0]["clientX"] * _0xde5f68),
        (_0x538611 = _0x4f8a31["touches"][0x0]["clientY"] * _0xde5f68),
        _0x359736())
      : ((_0x134945 = _0x4f8a31["changedTouches"][0x0]),
        (_0x1eb484 = !0x0),
        (_0x47eaf5 = _0x134945["clientX"] * _0xde5f68),
        (_0x34fd05 = _0x134945["clientY"] * _0xde5f68),
        (_0x399d15 = _0x47eaf5),
        (_0x5cb0bb = _0x34fd05),
        (joysickTouchID = _0x134945["identifier"]));
  }
};
_0x47658d["ontouchmove"] = function (_0x28af53) {
  resetAfk();
  _0x28af53["preventDefault"]();
  for (
    var _0x138cf2 = 0x0;
    _0x138cf2 < _0x28af53["changedTouches"]["length"];
    _0x138cf2++
  ) {
    var _0x5a83f1 = _0x28af53["changedTouches"][_0x138cf2];
    if (_0x5a83f1["identifier"] == _0x4b060d["pressedTouchID"]) {
      if (-0x1 == _0x48df68["pressedTouchID"]) {
        var _0x38a36c = _0x48df68["testPosHitsButton"](
            _0x5a83f1["clientX"] * _0xde5f68,
            _0x5a83f1["clientY"] * _0xde5f68,
          ),
          _0x5a83f1 = _0x48df68["pressed"];
        (_0x48df68["pressed"] = _0x38a36c) && !_0x5a83f1
          ? _0x57c272(_0x2a6d89, !0x0)
          : !_0x38a36c && _0x5a83f1 && _0x57c272(_0x2a6d89, !0x1);
      }
    } else if (_0x1a1b0d)
      ((_0xac9da4 = _0x5a83f1["clientX"] * _0xde5f68),
        (_0x538611 = _0x5a83f1["clientY"] * _0xde5f68),
        _0x359736());
    else if (_0x1eb484 && _0x5a83f1["identifier"] == joysickTouchID) {
      var _0x38a36c = _0x5a83f1["clientX"] * _0xde5f68 - _0x47eaf5,
        _0x5a83f1 = _0x5a83f1["clientY"] * _0xde5f68 - _0x34fd05,
        _0x237403 = Math["sqrt"](_0x38a36c * _0x38a36c + _0x5a83f1 * _0x5a83f1);
      if (0x0 < _0x237403) {
        _0x38a36c /= _0x237403;
        _0x5a83f1 /= _0x237403;
        _0x237403 = Math["min"](0x1, _0x237403 / (joystickRad * _0xde5f68));
        0.2 > _0x237403 && (_0x237403 = 0x0);
        var _0x41797b = Math["pow"](_0x237403, 0x3);
        0.1 > _0x41797b && (_0x41797b = 0x0);
        _0x41797b *= 0x12c * _0xde5f68;
        _0x2d68cf = _0x3a8f7a(_0x1539a6, Math["atan2"](_0x5a83f1, _0x38a36c));
        _0x2d04c7 = _0x237403;
        _0x399d15 = _0x47eaf5 + joystickRad * _0xde5f68 * _0x38a36c * _0x237403;
        _0x5cb0bb = _0x34fd05 + joystickRad * _0xde5f68 * _0x5a83f1 * _0x237403;
        _0xac9da4 = _0xfb08b / 0x2 + _0x38a36c * _0x41797b;
        _0x538611 = _0x4b09d5 / 0x2 + _0x5a83f1 * _0x41797b;
        _0x359736();
      }
    }
  }
};
_0x47658d["ontouchend"] = function (_0x422f20) {
  for (
    var _0x5cfc67 = 0x0;
    _0x5cfc67 < _0x422f20["changedTouches"]["length"];
    _0x5cfc67++
  ) {
    var _0x144a9d = _0x422f20["changedTouches"][_0x5cfc67];
    if (_0x1eb484 && _0x144a9d["identifier"] == joysickTouchID)
      ((_0x1eb484 = !0x1), (joysickTouchID = -0x1));
    else
      for (var _0x5149d3 = 0x0; _0x5149d3 < _0x32c085["length"]; _0x5149d3++) {
        var _0x3ceb55 = _0x32c085[_0x5149d3];
        if (
          _0x3ceb55["pressed"] &&
          _0x3ceb55["pressedTouchID"] == _0x144a9d["identifier"] &&
          _0x3ceb55["touchEnabled"]
        ) {
          _0x3ceb55["pressed"] = !0x1;
          _0x3ceb55["pressedTouchID"] = -0x1;
          if (_0x8723f2) _0x3ceb55["onButtonTouchEnd"]();
          return;
        }
      }
  }
};
_0x47658d["ontouchcancel"] = function (_0x1a0b60) {
  console["log"]("touch\x20cancel");
  _0x47658d["ontouchend"](_0x1a0b60);
};
_0x47658d["ontouchleave"] = function (_0x20e82f) {
  console["log"]("touch leave");
};
_0x297890["prototype"] = {
  id: 0x0,
  oType: o_berry,
  spawnTime: 0x0,
  rPer: 0x0,
  updateTime: 0x0,
  x: 0x0,
  y: 0x0,
  ox: 0x0,
  oy: 0x0,
  nx: 0x0,
  ny: 0x0,
  rad: 0x0,
  oRad: 0x0,
  nRad: 0x0,
  angle: 0x0,
  oAngle: 0x0,
  angleDelta: 0x0,
  moveUpdF: 0x0,
  z: 0x0,
  name: "",
  dead: !0x1,
  type: 0x0,
  curBiome: 0x0,
  isRectangle: !0x1,
  rectW: 0x0,
  rectH: 0x0,
  specType: 0x0,
  toString: function () {
    return "[GObj\x20t=" + this["oType"] + " id=" + this["id"] + "]";
  },
};
_0x297890["prototype"]["flag_hurt"] = !0x1;
_0x297890["prototype"]["hpPer"] =
  _0x297890["prototype"]["hpPer_n"] =
  _0x297890["prototype"]["hpBarA"] =
    0x0;
_0x297890["prototype"]["infectionPer"] =
  _0x297890["prototype"]["infectionPer_n"] =
  _0x297890["prototype"]["infectionBarA"] =
    0x0;
_0x297890["prototype"]["hpBarTimeoutT"] = 0x0;
_0x297890["prototype"]["alwaysPlainOutline"] = !0x1;
_0x297890["prototype"]["doesDrawEffectScale"] = !0x1;
_0x297890["prototype"]["drawEffectScale_Slow"] = !0x1;
_0x297890["prototype"]["customInterfaceDraw"] = !0x1;
_0x297890["prototype"]["animateRadOnSpawn"] = !0x0;
_0x297890["prototype"]["customDraw"] = function (_0x5cced6) {
  switch (this["oType"]) {
    case cNum_SBupgrade:
      switch (this["curBiome"]) {
        case _0x1beb27:
          _0x5cced6
            ? _0x2da197(0x0, 0x0, this["rad"], col_outline_desert)
            : _0x2da197(0x0, 0x0, this["rad"] - 1.5, col_desert_hill);
          break;
        case _0x355260:
          _0x5cced6
            ? _0x2da197(0x0, 0x0, this["rad"], this["getOutlineColor"]())
            : _0x2da197(0x0, 0x0, this["rad"] - 1.5, col_ocean_sand);
          break;
        case _0xa8cadc:
          _0x5cced6
            ? _0x2da197(0x0, 0x0, this["rad"], "white")
            : _0x2da197(0x0, 0x0, this["rad"] - 1.5, col_snowcolor);
          break;
        default:
          _0x5cced6
            ? _0x2da197(0x0, 0x0, this["rad"], this["getOutlineColor"]())
            : _0x2da197("", col_outline_land);
      }
      break;
    case o_berryBush:
      _0x5cf09b["save"]();
      var _0x14c714;
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      var _0x6105bb;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x14c714);
      var _0xf4bb07 = this["curBiome"] == _0x355260 ? col_plankton2 : col_food2;
      _0x5cf09b["fillStyle"] = _0xf4bb07;
      _0x5cced6 = 0.8 * this["rad"];
      this["drawOutlinedCircle"]("", _0xf4bb07);
      _0x5cf09b["globalAlpha"] *= 0.98;
      _0x6105bb = 0.5 * -_0x5cced6 + 0xa * this["rPer"];
      var _0x7c694e = Math["max"](0x0, 0.65 * _0x5cced6 + _0x14c714) + 0x2;
      _0x2da197(0.5 * -_0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x6105bb = 0.5 * -_0x5cced6 - 0xa * this["rPer"];
      _0x7c694e = Math["max"](0x0, 0.73 * _0x5cced6 - _0x14c714);
      _0x2da197(0.5 * _0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x7c694e = Math["max"](0x0, 0.78 * _0x5cced6 + _0x14c714);
      _0x2da197(0.6 * _0x5cced6, 0.4 * _0x5cced6, _0x7c694e, _0xf4bb07);
      _0x6105bb = 0.5 * _0x5cced6 + 0xa * this["rPer"];
      _0x7c694e = Math["max"](0x0, 0.6 * _0x5cced6 + this["rPer"] - _0x14c714);
      _0x2da197(0.5 * -_0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x5cf09b["restore"]();
      break;
    case o_fruitTree:
      this["drawOutlinedCircle"](
        "",
        this["curBiome"] == _0x1beb27 ? "#9b702b" : "#1AAE31",
      );
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x14c714);
      _0x5cf09b["fillStyle"] = col_gameBg;
      _0x6105bb = 0.75 * this["rad"];
      _0x5cf09b["globalAlpha"] *= 0.8;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -_0x6105bb,
        0.5 * -_0x6105bb + 0xa * this["rPer"],
        Math["max"](0x0, 0.65 * _0x6105bb + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * _0x6105bb,
        0.5 * -_0x6105bb - 0xa * this["rPer"],
        Math["max"](0x0, 0.73 * _0x6105bb - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.6 * _0x6105bb,
        0.4 * _0x6105bb,
        Math["max"](0x0, 0.78 * _0x6105bb + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -_0x6105bb,
        0.5 * _0x6105bb,
        Math["max"](0x0, 0.6 * _0x6105bb + this["rPer"] - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["restore"]();
      break;
    case o_planktonBush:
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x14c714);
      _0x5cced6 = 0.8 * this["rad"];
      _0xf4bb07 = col_plankton2;
      this["drawOutlinedCircle"]("", _0xf4bb07);
      _0x5cf09b["globalAlpha"] *= 0.98;
      _0x6105bb = 0.5 * -_0x5cced6 + 0xa * this["rPer"];
      _0x7c694e = Math["max"](0x0, 0.65 * _0x5cced6 + _0x14c714) + 0x2;
      _0x2da197(0.5 * -_0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x6105bb = 0.5 * -_0x5cced6 - 0xa * this["rPer"];
      _0x7c694e = Math["max"](0x0, 0.73 * _0x5cced6 - _0x14c714);
      _0x2da197(0.5 * _0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x7c694e = Math["max"](0x0, 0.78 * _0x5cced6 + _0x14c714);
      _0x2da197(0.6 * _0x5cced6, 0.4 * _0x5cced6, _0x7c694e, _0xf4bb07);
      _0x6105bb = 0.5 * _0x5cced6 + 0xa * this["rPer"];
      _0x7c694e = Math["max"](0x0, 0.6 * _0x5cced6 + this["rPer"] - _0x14c714);
      _0x2da197(0.5 * -_0x5cced6, _0x6105bb, _0x7c694e, _0xf4bb07);
      _0x5cf09b["restore"]();
      break;
    case cNum_SBdowngrade:
      _0x5cf09b["save"]();
      _0x14c714 = this["curBiome"] == _0xa8cadc ? "#7790d8" : col_wat2;
      this["drawOutlinedCircle"]("", _0x14c714);
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 0x4 * Math["sin"](((0x2 * Math["PI"]) / 0x7) * _0x14c714);
      _0x5cf09b["fillStyle"] =
        this["curBiome"] == _0xa8cadc ? "#7790d8" : col_wat2;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x525408 ||
        (_0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.3 * this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.35 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"]());
      _0x5cf09b["restore"]();
      break;
    case o_berry:
      _0x6105bb = col_food1;
      this["curBiome"] == _0xa8cadc && (_0x6105bb = "#ac443c");
      this["drawOutlinedCircle"]("", _0x6105bb);
      break;
    case o_banana:
      if (
        (_0x14c714 = _0x16cb24(
          "img/banana" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_raspberry:
      if (
        (_0x14c714 = _0x16cb24(
          "img/rasp" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_pear:
      if (
        (_0x14c714 = _0x16cb24(
          "img/pear" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_seaweed:
      if (
        (_0x14c714 = _0x16cb24(
          "img/seaweed" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_starfish:
      if (
        (_0x14c714 = _0x16cb24(
          "img/starfish" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_kelp:
      if (
        (_0x14c714 = _0x16cb24(
          "img/kelp" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_clam:
      if (
        (_0x14c714 = _0x16cb24(
          "img/clam" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_conchShell:
      if (
        (_0x14c714 = _0x16cb24(
          "img/conch" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = 0x1 * this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_coconut:
      if (
        (_0x14c714 = _0x16cb24(
          "img/coconut" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_flockspot:
    case o_flock:
      break;
    case o_sleigh:
      if ((_0x14c714 = _0x16cb24("img/santa/sleig.png")))
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["angle"]),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_ostrichEgg:
      if (
        (_0x14c714 = _0x16cb24(
          "img/ostrichEgg" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_egg:
      _0x6105bb = "egg";
      0x1 == this["specType"] && (_0x6105bb = "goldenegg");
      if (
        (_0x14c714 = _0x16cb24(
          "img/" +
            _0x6105bb +
            (this["isEdibleOutlined"]() ? "_e" : "") +
            ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_beeHive:
      if (
        (_0x14c714 = _0x16cb24(
          "img/beehive" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](0.5 * this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_antHill:
      if ((_0x14c714 = _0x16cb24("img/desert/anthill/anthill.png")))
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](0.5 * this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"](),
          console["log"]("drawing anthill"));
      break;
    case o_honeyComb:
      if (
        (_0x14c714 = _0x16cb24(
          "img/honeycomb" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](0.5 * this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_quill:
      if ((_0x14c714 = _0x16cb24("img/quill.png")))
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case o_plankton:
      this["drawOutlinedCircle"]("", col_plankton1);
      _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
      _0x2da197(
        0.25 * this["rad"],
        0.4 * this["rad"],
        (0.3 + 0.15 * this["rPer"]) * this["rad"],
        "#905113",
      );
      break;
    case o_healingStone:
      switch (this["curBiome"]) {
        case _0x355260:
          _0x6105bb = "_ocean";
          break;
        case _0xa8cadc:
          _0x6105bb = "_arctic";
          break;
        default:
          _0x6105bb = "";
      }
      if ((_0x14c714 = _0x16cb24("img/healingStone" + _0x6105bb + ".png")))
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_volcano:
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0x1 * this["rad"]), "#815427");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.6 * this["rad"]), "#6e4b29");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.5 * this["rad"]), "#543d28");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.45 * this["rad"]), "#3f3124");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.33 * this["rad"]), "#241e19");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.25 * this["rad"]), "#120f0d");
      _0x2da197(0x0, 0x0, Math["max"](0x0, 0.2 * this["rad"]), col_lava);
      break;
    case o_lavaLake:
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 2.5 * Math["sin"](((0x2 * Math["PI"]) / 0x4) * _0x14c714);
      if (_0x5cced6)
        ((_0x5cf09b["fillStyle"] = col_lava),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]),
          _0x5cf09b["fill"]());
      else {
        _0x5cf09b["fillStyle"] = col_lava;
        _0x5cf09b["beginPath"]();
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        );
        _0x5cf09b["fill"]();
        _0x525408 ||
          (_0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.45 * this["rad"],
            0.45 * -this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.5 * this["rad"],
            0.5 * this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.55 * -this["rad"] * 0.707,
            0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
            Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.75 * -this["rad"],
            0.35 * -this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] + 0xa * this["rPer"],
            0x32 * this["rPer"],
            0x8,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] - 0x14 * this["rPer"],
            0x32 * this["rPer"],
            0xa,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"]());
        _0x5cf09b["save"]();
        _0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"];
        _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
        _0x6105bb = 0x8 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x14c714);
        this["flag_underWater"] &&
          ((_0x5cf09b["globalAlpha"] *= 0.5),
          this["animalType"] == a_croc && (_0x5cf09b["globalAlpha"] = 0.3));
        _0x5cf09b["fillStyle"] = "yellow";
        _0x14c714 = 0.15 * this["rad"];
        _0x5cf09b["beginPath"]();
        for (i = _0x5cced6 = 0x1; i <= _0x5cced6; i++)
          (_0x5cf09b["save"](),
            (_0x5cf09b["globalAlpha"] = 0.2),
            _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2 * i),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              -0.35 * this["rad"],
              -0.33 * this["rad"],
              Math["max"](0x0, _0x14c714 + _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              0.35 * this["rad"],
              -0.32 * this["rad"],
              Math["max"](0x0, _0x14c714 - _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              0.35 * this["rad"],
              0.36 * this["rad"],
              Math["max"](0x0, _0x14c714 + _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              -0.35 * this["rad"],
              0.35 * this["rad"],
              Math["max"](0x0, _0x14c714 - _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["restore"]());
        _0x5cf09b["restore"]();
      }
      _0x5cf09b["restore"]();
      break;
    case o_bog:
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 2.5 * Math["sin"](((0x2 * Math["PI"]) / 0x4) * _0x14c714);
      if (_0x5cced6)
        ((_0x5cf09b["fillStyle"] = "#5e5348"),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]),
          _0x5cf09b["fill"]());
      else {
        _0x5cf09b["fillStyle"] = "#706962";
        _0x5cf09b["beginPath"]();
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        );
        _0x5cf09b["fill"]();
        _0x525408 ||
          (_0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.45 * this["rad"],
            0.45 * -this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.5 * this["rad"],
            0.5 * this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.55 * -this["rad"] * 0.707,
            0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
            Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            0.75 * -this["rad"],
            0.35 * -this["rad"] + 0xf * this["rPer"],
            Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] + 0xa * this["rPer"],
            0x32 * this["rPer"],
            0x8,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] - 0x14 * this["rPer"],
            0x32 * this["rPer"],
            0xa,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"]());
        _0x5cf09b["save"]();
        _0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"];
        _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
        _0x6105bb = 0x8 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x14c714);
        this["flag_underWater"] &&
          ((_0x5cf09b["globalAlpha"] *= 0.5),
          this["animalType"] == a_croc && (_0x5cf09b["globalAlpha"] = 0.3));
        _0x5cf09b["fillStyle"] = "yellow";
        _0x14c714 = 0.15 * this["rad"];
        _0x5cf09b["beginPath"]();
        for (i = _0x5cced6 = 0x1; i <= _0x5cced6; i++)
          (_0x5cf09b["save"](),
            (_0x5cf09b["globalAlpha"] = 0.2),
            _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2 * i),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              -0.35 * this["rad"],
              -0.33 * this["rad"],
              Math["max"](0x0, _0x14c714 + _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              0.35 * this["rad"],
              -0.32 * this["rad"],
              Math["max"](0x0, _0x14c714 - _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              0.35 * this["rad"],
              0.36 * this["rad"],
              Math["max"](0x0, _0x14c714 + _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["beginPath"](),
            _0x5cf09b["arc"](
              -0.35 * this["rad"],
              0.35 * this["rad"],
              Math["max"](0x0, _0x14c714 - _0x6105bb),
              0x0,
              0x2 * Math["PI"],
            ),
            _0x5cf09b["fill"](),
            _0x5cf09b["restore"]());
        _0x5cf09b["restore"]();
      }
      _0x5cf09b["restore"]();
      break;
    case o_cloudBerry:
      if (
        (_0x14c714 = _0x16cb24(
          "img/cloudberry" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        (_0x5cf09b["save"](),
          (_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_arcticNut:
      if (
        (_0x14c714 = _0x16cb24(
          "img/arcticNut" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        (_0x5cf09b["save"](),
          (_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_carrot:
      if (
        (_0x14c714 = _0x16cb24(
          "img/carrot" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_watermelon:
      if (
        (_0x14c714 = _0x16cb24(
          "img/watermelon" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_poisonBerry:
      _0x5cf09b["save"]();
      _0x2da197(
        0x0,
        0x0,
        this["rad"],
        this["isEdibleOutlined"]()
          ? col_edibleOutline
          : _0xf59bda(this["curBiome"]),
      );
      _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"] - 0x2), "#74e61e");
      _0x5cf09b["restore"]();
      break;
    case o_watermelonSlice:
      if (
        (_0x14c714 = _0x16cb24(
          "img/watermelonSlice" +
            (this["isEdibleOutlined"]() ? "_e" : "") +
            ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_meatSmall:
    case o_meatMedium:
    case o_meatLarge:
      if (
        (_0x14c714 = _0x16cb24(
          "img/meat" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      break;
    case o_mushroom:
    case o_bigMushroom:
      _0x6105bb = 0x2;
      _0x14c714 = this["oType"] == o_bigMushroom ? 0xf : 0x9;
      _0x5cf09b["fillStyle"] = this["getOutlineColor"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["rect"](
        -_0x14c714 / 0x2 - _0x6105bb,
        -_0x6105bb,
        _0x14c714 + 0x2 * _0x6105bb,
        0.8 * this["rad"] + 0x2 * _0x6105bb,
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["fillStyle"] = "#FFCA49";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["rect"](
        -_0x14c714 / 0x2,
        0x0 + _0x6105bb / 0x2,
        _0x14c714,
        0.8 * this["rad"] - _0x6105bb / 0x2,
      );
      _0x5cf09b["fill"]();
      _0x525408 ||
        (_0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"]),
          Math["PI"],
          0x2 * Math["PI"],
        ),
        (_0x5cf09b["fillStyle"] = this["getOutlineColor"]()),
        _0x5cf09b["fill"]());
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - _0x6105bb),
        Math["PI"],
        0x2 * Math["PI"],
      );
      _0x5cf09b["fillStyle"] =
        this["oType"] == o_bigMushroom ? "#B8413B" : "#CFAD59";
      _0x5cf09b["fill"]();
      break;
    case o_bigMushroomBush:
      _0x6105bb = 0x2;
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x14c714);
      _0x5cf09b["fillStyle"] = "#45D157";
      _0x5cf09b["globalAlpha"] *= 0.93;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -this["rad"],
        0.5 * -this["rad"] + 0xa * this["rPer"],
        Math["max"](0x0, 0.55 * this["rad"] + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * this["rad"],
        0.5 * -this["rad"] - 0xa * this["rPer"],
        Math["max"](0x0, 0.43 * this["rad"] - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.6 * this["rad"],
        0.4 * this["rad"],
        Math["max"](0x0, 0.48 * this["rad"] + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -this["rad"],
        0.5 * this["rad"],
        Math["max"](0x0, 0.4 * this["rad"] + this["rPer"] - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["restore"]();
      _0x14c714 = 0x14;
      _0x5cf09b["fillStyle"] = this["getOutlineColor"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["rect"](
        -_0x14c714 / 0x2 - _0x6105bb,
        -_0x6105bb,
        _0x14c714 + 0x2 * _0x6105bb,
        0.8 * this["rad"] + 0x2 * _0x6105bb,
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["fillStyle"] = "#FFCA49";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["rect"](
        -_0x14c714 / 0x2,
        0x0 + _0x6105bb / 0x2,
        _0x14c714,
        0.8 * this["rad"] - _0x6105bb / 0x2,
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, 0.8 * this["rad"]),
        Math["PI"],
        0x2 * Math["PI"],
      );
      _0x5cf09b["fillStyle"] = this["getOutlineColor"]();
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, 0.8 * this["rad"] - _0x6105bb),
        Math["PI"],
        0x2 * Math["PI"],
      );
      _0x5cf09b["fillStyle"] = "#B8413B";
      _0x5cf09b["fill"]();
      break;
    case o_lillypad:
      if (
        (_0x14c714 = _0x16cb24(
          "img/lillypad" + (this["isEdibleOutlined"]() ? "_e" : "") + ".png",
        ))
      )
        ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ));
      break;
    case cNum_watershoot:
      this["drawOutlinedCircle"]("", "#9F8641");
      _0x2da197(
        0x0 - this["rPer"],
        0x0 - this["rPer"],
        Math["max"](0x0, this["rad"] - 0x7),
        "#7E6A35",
      );
      _0x2da197(
        0x0 + this["rPer"],
        0x1,
        Math["max"](0x0, this["rad"] - 0xc),
        "#5C4E28",
      );
      break;
    case o_abilityGObj:
      console["log"]("ERROR: " + this + " should be subclassed!");
      break;
    case o_hidingHoleOcean:
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x6105bb = 1.2;
      _0x7c694e =
        2.5 * Math["cos"](((0x2 * Math["PI"]) / _0x6105bb) * _0x14c714);
      _0x6105bb =
        2.5 * Math["sin"](((0x2 * Math["PI"]) / _0x6105bb) * _0x14c714);
      this["drawOutlinedCircle"]("", "#2CAAC4");
      _0x525408 ||
        _0x2da197(
          0x0 + _0x7c694e / 0x2 - this["rPer"],
          0x0 + _0x6105bb / 0x2 - this["rPer"],
          Math["max"](0x0, this["rad"] - 0x6),
          "#2D93B0",
        );
      _0x2da197(
        0x0 + _0x7c694e / 4.5 + this["rPer"],
        0x1 + _0x6105bb / 1.5,
        Math["max"](0x0, this["rad"] - 0xe),
        "#29A0BA",
      );
      _0x2da197(
        0x0 + _0x7c694e / 1.5 - 0x2 * this["rPer"],
        _0x6105bb,
        Math["max"](0x0, this["rad"] - 18.5 + _0x6105bb / 0x5),
        "#2B8CAA",
      );
      _0x2da197(
        0x0 + _0x7c694e / 1.5 - 0x2 * this["rPer"],
        _0x6105bb,
        Math["max"](0x0, this["rad"] - 24.5 + _0x6105bb / 0xb),
        "#28829E",
      );
      break;
    case fight_bestOf9:
      this["drawOutlinedCircle"]("", "#9F8641");
      _0x525408 ||
        _0x2da197(
          0x0 - this["rPer"],
          0x0 - this["rPer"],
          Math["max"](0x0, this["rad"] - 0x7),
          "#7E6A35",
        );
      _0x2da197(
        0x0 + this["rPer"],
        0x1,
        Math["max"](0x0, this["rad"] - 0xe),
        "#5C4E28",
      );
      _0x2da197(
        0x0 - 0x2 * this["rPer"] - 0x3,
        0x1,
        Math["max"](0x0, this["rad"] - 18.5),
        "#40371D",
      );
      break;
    case cNum_keyD:
      _0x5cf09b["save"]();
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x14c714);
      switch (this["curBiome"]) {
        case _0x355260:
          _0x6105bb = "#786810";
          break;
        case _0xa8cadc:
          _0x6105bb = "#CED0D0";
          break;
        default:
        case _0x54cb8e:
          _0x6105bb = "#45D157";
          break;
        case _0x1beb27:
          _0x6105bb = "#9b6f31";
      }
      _0x5cf09b["fillStyle"] = _0x6105bb;
      _0x5cf09b["globalAlpha"] *= 0.93;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -this["rad"],
        0.5 * -this["rad"] + 0xa * this["rPer"],
        Math["max"](0x0, 0.65 * this["rad"] + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * this["rad"],
        0.5 * -this["rad"] - 0xa * this["rPer"],
        Math["max"](0x0, 0.73 * this["rad"] - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.6 * this["rad"],
        0.4 * this["rad"],
        Math["max"](0x0, 0.78 * this["rad"] + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0.5 * -this["rad"],
        0.5 * this["rad"],
        Math["max"](0x0, 0.6 * this["rad"] + this["rPer"] - _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["restore"]();
      break;
    case o_biome_volcano:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cf09b["fillStyle"] = "#604729";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x525408 ||
        ((_0x5cf09b["fillStyle"] = "#8A681B"),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] + 0xa * this["rPer"],
          0x32 * this["rPer"],
          0x8,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] - 0x14 * this["rPer"],
          0x32 * this["rPer"],
          0xa,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"]());
      _0x5cf09b["restore"]();
      break;
    case o_biome_poison:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cf09b["fillStyle"] = "#605649";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x525408 ||
        ((_0x5cf09b["fillStyle"] = "#5e4f36"),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] + 0xa * this["rPer"],
          0x32 * this["rPer"],
          0x8,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] - 0x14 * this["rPer"],
          0x32 * this["rPer"],
          0xa,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"]());
      _0x5cf09b["restore"]();
      break;
    case cNum_keyE:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cf09b["fillStyle"] = "#8B7833";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x525408 ||
        ((_0x5cf09b["fillStyle"] = "#98803A"),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        0x32 < this["rad"] &&
          (_0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] + 0xa * this["rPer"],
            0x32 * this["rPer"],
            0x8,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] - 0x14 * this["rPer"],
            0x32 * this["rPer"],
            0xa,
            0xa,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"]()));
      _0x5cf09b["restore"]();
      break;
    case o_arcticIce:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cf09b["fillStyle"] = "#8CC3C7";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x525408 ||
        ((_0x5cf09b["fillStyle"] = "#9DDADE"),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] + 0xa * this["rPer"],
          0x32 * this["rPer"],
          0x0 == this["specType"] ? 0x8 : 0x4,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] - 0x14 * this["rPer"],
          0x32 * this["rPer"],
          0xa,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"]());
      _0x5cf09b["restore"]();
      break;
    case o_lake:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x14c714 = 5.5 * Math["sin"](((0x2 * Math["PI"]) / 0x4) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cf09b["fillStyle"] = col_ocean_sand;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x5cf09b["fillStyle"] =
        this["curBiome"] == _0xa8cadc ? "#8da0d6" : col_wat2;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x525408 ||
        (_0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] + 0xa * this["rPer"],
          0x32 * this["rPer"],
          0x0 == this["specType"] ? 0x8 : 0x4,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] - 0x14 * this["rPer"],
          0x32 * this["rPer"],
          0xa,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"]());
      _0x5cf09b["restore"]();
      break;
    case o_biome_ocean_extraWater:
      _0x5cf09b["save"]();
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x14c714 = (_0x2d5a16 - _0x4a6ed7) / 0x3e8;
      _0x14c714 = 5.5 * Math["sin"](((0x2 * Math["PI"]) / 0x5) * _0x14c714);
      _0x6105bb = 0x4;
      _0x5cced6 ||
        ((_0x5cf09b["fillStyle"] = _0xa0ba75),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - _0x6105bb + _0x14c714),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x525408 ||
          (_0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] + 0xa * this["rPer"],
            0x32 * this["rPer"],
            0x8,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            this["rad"] - 0x14 * this["rPer"],
            0x32 * this["rPer"],
            0xa,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"]()));
      _0x5cf09b["restore"]();
      break;
    case o_biome_ocean:
      _0x14c714 = (_0x2d5a16 - _0x4a6ed7) / 0x3e8;
      _0x6105bb = -8.5 * Math["sin"](((0x2 * Math["PI"]) / 0x5) * _0x14c714);
      0x1 == (this["x"] > _0x20d9a4 / 0x2 ? 0x1 : 0x0)
        ? ((_0x5cf09b["fillStyle"] = _0xa0ba75),
          _0x5cf09b["fillRect"](
            -this["rectW"] / 0x2 + _0x6105bb,
            -this["rectH"] / 0x2 + _0x6105bb + 0xa,
            this["rectW"] - _0x6105bb,
            this["rectH"] - _0x6105bb - 0xa,
          ),
          _0x5cf09b["beginPath"](),
          _0x5cf09b["arc"](
            -this["rectW"] / 0x2 + 0x32,
            -this["rectH"] / 0x2 + 0x32,
            0x46 - _0x6105bb,
            0x0,
            0x2 * Math["PI"],
          ),
          _0x5cf09b["fill"](),
          (_0x6105bb = 0x23))
        : ((_0x5cf09b["fillStyle"] = _0xa0ba75),
          (_0x6105bb *= -0x1),
          _0x5cf09b["fillRect"](
            -this["rectW"] / 0x2,
            -this["rectH"] / 0x2 - _0x6105bb + 0xa,
            this["rectW"] + _0x6105bb,
            this["rectH"] + _0x6105bb - 0xa,
          ),
          (_0x6105bb = 0x19));
      _0x217d16(
        -this["rectW"] / 0x2 + _0x6105bb,
        -this["rectH"] / 0x2 + _0x6105bb,
        this["rectW"] / 0x2 - _0x6105bb,
        this["rectH"] / 0x2 - _0x6105bb,
        this["x"],
        this["y"],
      );
      break;
    case o_beach:
      _0x5cf09b["fillStyle"] = col_ocean_sand;
      _0x5cced6 = -this["rectW"] / 0x2;
      var _0x7c694e = this["rectW"] / 0x2,
        _0xf4bb07 = -this["rectH"] / 0x2,
        _0x64dfc1 = this["rectH"] / 0x2;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["moveTo"](_0x5cced6, _0xf4bb07);
      var _0x5789ae = 0x14,
        _0x50f6e9 = [
          -0xf, 0xa, -0xa, 0xc, 0x0, 0x5, -0xa, 0x5, -0xc, 0x5, 0xa, 0x0, -0x6,
        ],
        _0x39faec = 0x2d,
        _0x1d937 = 0x0,
        _0x2aa915 = _0x20d9a4 - this["x"],
        _0x2530c9 = 0x0 - this["x"],
        _0x285071 = _0x1513cb - this["y"],
        _0x4017c1 = 0x0 - this["y"];
      _0x14c714 = _0x5cced6 - _0x5789ae;
      for (_0x6105bb = _0xf4bb07; _0x6105bb < _0x64dfc1; _0x6105bb += _0x39faec)
        (_0x5cf09b["lineTo"](
          Math["min"](
            _0x2aa915,
            Math["max"](_0x2530c9, _0x14c714 + _0x50f6e9[_0x1d937]),
          ),
          _0x6105bb,
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x5cced6, _0x64dfc1);
      _0x6105bb = _0x64dfc1 + _0x5789ae;
      for (_0x14c714 = _0x5cced6; _0x14c714 < _0x7c694e; _0x14c714 += _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0x64dfc1);
      _0x14c714 = _0x7c694e + _0x5789ae;
      for (_0x6105bb = _0x64dfc1; _0x6105bb > _0xf4bb07; _0x6105bb -= _0x39faec)
        (_0x5cf09b["lineTo"](
          Math["min"](
            _0x2aa915,
            Math["max"](_0x2530c9, _0x14c714 + _0x50f6e9[_0x1d937]),
          ),
          _0x6105bb,
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0xf4bb07);
      _0x6105bb = _0xf4bb07 - _0x5789ae;
      for (_0x14c714 = _0x7c694e; _0x14c714 > _0x5cced6; _0x14c714 -= _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["closePath"]();
      _0x5cf09b["fill"]();
      break;
    case o_biome_desert:
      _0x5cf09b["fillStyle"] = col_desert;
      _0x5cf09b["fillRect"](
        -this["rectW"] / 0x2,
        -this["rectH"] / 0x2,
        this["rectW"],
        this["rectH"],
      );
      _0x6105bb = 0x23;
      _0x217d16(
        -this["rectW"] / 0x2 + _0x6105bb,
        -this["rectH"] / 0x2 + _0x6105bb,
        this["rectW"] / 0x2 - _0x6105bb,
        this["rectH"] / 0x2 - _0x6105bb,
        this["x"],
        this["y"],
      );
      _0x5cf09b["fillStyle"] = col_desert;
      _0x5cced6 = -this["rectW"] / 0x2;
      _0x7c694e = this["rectW"] / 0x2;
      _0xf4bb07 = -this["rectH"] / 0x2 + 0x3;
      _0x64dfc1 = -this["rectH"] / 0x2 - 0xf;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["moveTo"](_0x5cced6, _0xf4bb07);
      _0x5789ae = 0x0;
      _0x50f6e9 = [
        -0xf, 0x5, 0xa, 0x0, -0xa, 0x3, 0xc, 0x4, 0x0, 0x3, 0x5, -0xa, 0x5,
        -0xc, 0x5, 0xa, 0x0, -0x6,
      ];
      _0x39faec = 0x3c;
      _0x1d937 = 0x0;
      _0x285071 = _0x1513cb - this["y"];
      _0x4017c1 = 0x0 - this["y"];
      _0x5cf09b["lineTo"](_0x5cced6, _0x64dfc1);
      _0x6105bb = _0x64dfc1 + _0x5789ae;
      for (_0x14c714 = _0x5cced6; _0x14c714 < _0x7c694e; _0x14c714 += _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0x64dfc1);
      _0x5cf09b["lineTo"](_0x7c694e, _0xf4bb07);
      _0x5cf09b["closePath"]();
      _0x5cf09b["fill"]();
      break;
    case o_biome_arctic:
      _0x5cf09b["fillStyle"] = "#ececec";
      _0x5cf09b["fillRect"](
        -this["rectW"] / 0x2,
        -this["rectH"] / 0x2,
        this["rectW"],
        this["rectH"],
      );
      _0x5cced6 = -this["rectW"] / 0x2;
      _0x7c694e = this["rectW"] / 0x2;
      _0xf4bb07 = this["rectH"] / 0x2 - 0x14;
      _0x64dfc1 = this["rectH"] / 0x2;
      snowLandWidth = this["rectW"];
      snowLandHeight = this["rectH"];
      _0x5cf09b["beginPath"]();
      _0x5cf09b["moveTo"](_0x5cced6, _0xf4bb07);
      _0x5789ae = 0x14;
      _0x50f6e9 = [
        -0xf, 0x5, 0xa, 0x0, -0xa, 0x3, 0xc, 0x4, 0x0, 0x3, 0x5, -0xa, 0x5,
        -0xc, 0x5, 0xa, 0x0, -0x6,
      ];
      _0x39faec = 0x3c;
      _0x1d937 = 0x0;
      _0x285071 = _0x1513cb - this["y"];
      _0x4017c1 = 0x0 - this["y"];
      _0x5cf09b["lineTo"](_0x5cced6, _0x64dfc1);
      _0x6105bb = _0x64dfc1 + _0x5789ae;
      for (_0x14c714 = _0x5cced6; _0x14c714 < _0x7c694e; _0x14c714 += _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0x64dfc1);
      _0x5cf09b["lineTo"](_0x7c694e, _0xf4bb07);
      _0x5cf09b["closePath"]();
      _0x5cf09b["fill"]();
      _0x6105bb = 0x14;
      _0x217d16(
        -this["rectW"] / 0x2 + _0x6105bb,
        -this["rectH"] / 0x2 + _0x6105bb,
        this["rectW"] / 0x2 - _0x6105bb,
        this["rectH"] / 0x2 - _0x6105bb,
        this["x"],
        this["y"],
      );
      break;
    case o_river:
      _0x5cf09b["fillStyle"] = col_wat2;
      _0x5cf09b["fillRect"](
        -this["rectW"] / 0x2,
        -this["rectH"] / 0x2,
        this["rectW"],
        this["rectH"],
      );
      _0x5cf09b["fillStyle"] = col_wat2;
      _0x5cced6 = -this["rectW"] / 0x2;
      _0x7c694e = this["rectW"] / 0x2;
      _0xf4bb07 = -this["rectH"] / 0x2 + 0x3;
      _0x64dfc1 = -this["rectH"] / 0x2 - 0xf;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["moveTo"](_0x5cced6, _0xf4bb07);
      _0x5789ae = 0x0;
      _0x50f6e9 = [
        -0xf, 0x5, 0xa, 0x0, -0xa, 0x3, 0xc, 0x4, 0x0, 0x3, 0x5, -0xa, 0x5,
        -0xc, 0x5, 0xa, 0x0, -0x6,
      ];
      _0x39faec = 0x3c;
      _0x1d937 = 0x0;
      _0x285071 = _0x1513cb - this["y"];
      _0x4017c1 = 0x0 - this["y"];
      _0x5cf09b["lineTo"](_0x5cced6, _0x64dfc1);
      _0x6105bb = _0x64dfc1 + _0x5789ae;
      for (_0x14c714 = _0x5cced6; _0x14c714 < _0x7c694e; _0x14c714 += _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0x64dfc1);
      _0x5cf09b["lineTo"](_0x7c694e, _0xf4bb07);
      _0x5cf09b["closePath"]();
      _0x5cf09b["fill"]();
      _0x5cf09b["fillStyle"] = col_wat2;
      _0x5cced6 = -this["rectW"] / 0x2;
      _0x7c694e = this["rectW"] / 0x2;
      _0xf4bb07 = this["rectH"] / 0x2 - 0x3;
      _0x64dfc1 = this["rectH"] / 0x2 + 0xf;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["moveTo"](_0x5cced6, _0xf4bb07);
      _0x5789ae = 0x0;
      _0x50f6e9 = [
        -0xf, 0x5, 0xa, 0x0, -0xa, 0x3, 0xc, 0x4, 0x0, 0x3, 0x5, -0xa, 0x5,
        -0xc, 0x5, 0xa, 0x0, -0x6,
      ];
      _0x39faec = 0x3c;
      _0x1d937 = 0x0;
      _0x285071 = _0x1513cb - this["y"];
      _0x4017c1 = 0x0 - this["y"];
      _0x5cf09b["lineTo"](_0x5cced6, _0x64dfc1);
      _0x6105bb = _0x64dfc1 + _0x5789ae;
      for (_0x14c714 = _0x5cced6; _0x14c714 < _0x7c694e; _0x14c714 += _0x39faec)
        (_0x5cf09b["lineTo"](
          _0x14c714,
          Math["min"](
            _0x285071,
            Math["max"](_0x4017c1, _0x6105bb + _0x50f6e9[_0x1d937]),
          ),
        ),
          (_0x1d937 = (_0x1d937 + 0x1) % _0x50f6e9["length"]));
      _0x5cf09b["lineTo"](_0x7c694e, _0x64dfc1);
      _0x5cf09b["lineTo"](_0x7c694e, _0xf4bb07);
      _0x5cf09b["closePath"]();
      _0x5cf09b["fill"]();
      if (
        (_0x14c714 = _0x16cb24(
          "img/riverCurrent" + this["riverSpecT"] + ".png",
        ))
      )
        for (_0x6105bb = -this["rectW"] / 0x2, i = 0x0; 0x28 > i; i++)
          ((_0x5cced6 = (0x64 / 0x78) * this["riverFlowSpeedX"] * 0x3e8),
            (_0x7c694e =
              ((_0x2d5a16 - this["spawnTime"]) % _0x5cced6) / _0x5cced6),
            _0x5cf09b["drawImage"](
              _0x14c714,
              _0x6105bb + 0x64 * _0x7c694e,
              -this["rectH"] / 0x2,
              0x64,
              this["rectH"],
            ),
            (_0x6105bb += 0x64));
      break;
    case cNum_leftClick:
      _0x5cf09b["fillStyle"] = col_gameBg;
      _0x5cf09b["fillRect"](
        -this["rectW"] / 0x2,
        -this["rectH"] / 0x2,
        this["rectW"],
        this["rectH"],
      );
      _0x6105bb = 0x2d;
      _0x217d16(
        -this["rectW"] / 0x2 + _0x6105bb,
        -this["rectH"] / 0x2 + _0x6105bb,
        this["rectW"] / 0x2 - _0x6105bb,
        this["rectH"] / 0x2 - _0x6105bb,
        this["x"],
        this["y"],
      );
      break;
    case o_rockHill:
      _0x6105bb =
        this["curBiome"] == _0x1beb27 ? col_rockHill_desert : col_rockHill;
      _0x5cced6
        ? _0x2da197(0x0, 0x0, this["rad"], this["getOutlineColor"]())
        : _0x2da197(0x0, 0x0, this["rad"] - 1.5, _0x6105bb);
      break;
    case o_lakeIsland:
      _0x5cf09b["fillStyle"] = col_ocean_sand;
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"]),
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      _0x5cf09b["fillStyle"] = "#E4D04C";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](
        -0x5 + 0xa * this["rPer"],
        -0x5 + 0xa * this["rPer"],
        0.8 * this["rad"],
        0x0,
        0x2 * Math["PI"],
      );
      _0x5cf09b["fill"]();
      break;
    case o_waterDrop:
      _0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x6105bb = _0x1e0ff5(_0x14c714, 0x1, 0x5, 0x2);
      _0x14c714 = _0x1e0ff5(_0x14c714, 0x1, 0.2, 0x2);
      _0x5cf09b["globalAlpha"] = 0.5;
      _0x2da197(0x0, 0x0, this["rad"], col_wat1);
      _0x5cced6 = -(-0.2 + _0x6105bb) * _0x52a3b5(0x5a);
      _0x5cf09b["save"]();
      _0x5cf09b["scale"](0x1, 0x1 + _0x14c714);
      _0x5cf09b["globalAlpha"] = 0.3;
      _0x5cf09b["rotate"](_0x5cced6);
      _0x2da197(0x0, 0x0, this["rad"] - _0x6105bb, "#2CAAC4");
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      _0x5cf09b["scale"](0x1 + _0x14c714, 0x1);
      _0x5cf09b["globalAlpha"] = 0.1;
      _0x5cf09b["rotate"](_0x5cced6);
      _0x2da197(0x0, 0x0, 0.9 * this["rad"] - _0x6105bb, "white");
      _0x5cf09b["restore"]();
      break;
    case o_water:
      _0x14c714 = this["curBiome"] == _0xa8cadc ? "#8fa4e0" : col_wat1;
      0x1 == this["specType"] && _0x41418b == a_komodoDragon
        ? (_0x5cf09b["save"](),
          _0x2da197(0x0, 0x0, this["rad"], col_sweat),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"] - 1.5), _0x14c714),
          _0x5cf09b["restore"]())
        : this["drawOutlinedCircle"]("", _0x14c714);
      break;
    case o_snowBall:
      (_0x14c714 = _0x16cb24("img/snowball.png"))
        ? ((_0x6105bb = this["rad"]),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x14c714,
            -_0x6105bb,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ))
        : this["drawOutlinedCircle"]("", "white");
      break;
    case o_spiderWeb:
      break;
    case o_poisonBall:
      _0x5cf09b["save"]();
      _0x2da197(
        0x0,
        0x0,
        this["rad"],
        this["isEdibleOutlined"]()
          ? col_edibleOutline
          : _0xf59bda(this["curBiome"]),
      );
      _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"] - 0x2), col_wat1);
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      _0x6105bb = 0.3;
      _0x14c714 = 0.5 * (0.7 - _0x6105bb);
      _0x5cf09b["globalAlpha"] *=
        _0x6105bb +
        _0x14c714 +
        _0x14c714 *
          Math["sin"](
            ((0x2 * Math["PI"]) / 1.2) *
              ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
          );
      _0x5cf09b["globalAlpha"] *= this["effA_poison"];
      _0x2da197(0x0, 0x0, this["rad"] + 2.6, "#7FF600");
      _0x5cf09b["restore"]();
      break;
    case o_fireTornado:
      _0x5cf09b["save"]();
      if ((_0x5cced6 = _0x16cb24("img/firetornado.png")))
        ((_0x6105bb = this["rad"]),
          (_0x7c694e = 0x3e8),
          (_0x7c694e =
            ((_0x2d5a16 - this["spawnTime"]) % _0x7c694e) / _0x7c694e),
          (_0x14c714 = 0x2 * _0x7c694e * Math["PI"]),
          (_0x7c694e = 0x7d0),
          (_0x7c694e =
            ((_0x2d5a16 - this["spawnTime"]) % _0x7c694e) / _0x7c694e),
          (_0xf4bb07 = 0x2 * _0x7c694e * Math["PI"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](_0x14c714),
          (_0x5cf09b["globalAlpha"] *= 0x1),
          (_0x14c714 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
          (_0x7c694e =
            6.5 * Math["cos"](((0x2 * Math["PI"]) / 2.2) * _0x14c714)),
          (_0x5cf09b["globalAlpha"] = 0x1),
          _0x5cf09b["drawImage"](
            _0x5cced6,
            -_0x6105bb - _0x7c694e / 2.2,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](_0xf4bb07),
          _0x5cf09b["drawImage"](
            _0x5cced6,
            -_0x6105bb - _0x7c694e / 2.2,
            -_0x6105bb,
            0x2 * _0x6105bb,
            0x2 * _0x6105bb,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
      break;
    case o_fireBall:
      _0x6105bb = 0.15;
      _0x14c714 = 0.5 * (0.8 - _0x6105bb);
      _0x6105bb =
        _0x6105bb +
        _0x14c714 +
        _0x14c714 *
          Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
      _0x5cf09b["save"]();
      _0x5cf09b["globalAlpha"] *= _0x6105bb;
      _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"]), "#F6EA65");
      _0x5cf09b["restore"]();
      _0x6105bb = 0.85;
      _0x14c714 = 0.5 * (0x1 - _0x6105bb);
      _0x6105bb =
        _0x6105bb +
        _0x14c714 +
        _0x14c714 *
          Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
      if (
        (_0x14c714 = _0x16cb24(
          0x1 == Math["trunc"](_0x2d5a16 / 0x12c) % 0x2
            ? "img/fire.png"
            : "img/fire2.png",
        ))
      )
        ((_0x5cced6 = 0.3 * this["rad"]),
          (_0x7c694e = (0x2 * this["rad"] * (0x2 + 0x2 * _0x6105bb)) / 0x3),
          (_0xf4bb07 = 0x2 * this["rad"] * _0x6105bb),
          _0x5cf09b["save"](),
          _0x14c714 &&
            ((_0x5cf09b["globalAlpha"] =
              _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x6105bb),
            _0x5cf09b["drawImage"](
              _0x14c714,
              0x0 + -0.5 * _0x7c694e,
              _0x5cced6 + -0.95 * _0xf4bb07,
              _0x7c694e,
              _0xf4bb07,
            )),
          _0x5cf09b["restore"]());
      break;
    case cNum_rightClick:
      break;
    default:
      this["isRectangle"]
        ? ((_0x5cf09b["fillStyle"] = "black"),
          _0x5cf09b["fillRect"](
            -this["rectW"] / 0x2,
            -this["rectH"] / 0x2,
            this["rectW"],
            this["rectH"],
          ))
        : this["drawOutlinedCircle"]("????", "black");
  }
};
_0x297890["prototype"]["beforeCustomDraw"] = function () {};
_0x297890["prototype"]["afterCustomDraw"] = function () {};
_0x297890["prototype"]["drawImage"] = function (
  _0x197296,
  _0x8fff9e,
  _0x58b57e,
  _0x1ac274,
  _0x15fe85,
  _0x42b2da,
) {
  void 0x0 !== _0x42b2da && _0x5cf09b["rotate"](_0x42b2da);
  _0x5cf09b["drawImage"](_0x197296, _0x8fff9e, _0x58b57e, _0x1ac274, _0x15fe85);
};
_0x297890["prototype"]["draw"] = function (_0x1d9ad7) {
  this["moveUpdF"] = this["moveUpdate"]();
  this["beforeCustomDraw"]();
  _0x5cf09b["save"]();
  _0x5cf09b["translate"](this["x"], this["y"]);
  if (this["doesDrawEffectScale"] && !_0x525408) {
    var _0x4df4ed;
    _0x4df4ed = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    var _0x1e8c09 = 1.5,
      _0x4da89a = 0.1;
    this["drawEffectScale_Slow"] && ((_0x1e8c09 = 2.5), (_0x4da89a = 0.04));
    _0x4df4ed =
      _0x4da89a * Math["sin"](((0x2 * Math["PI"]) / _0x1e8c09) * _0x4df4ed);
    _0x5cf09b["scale"](0x1 + _0x4df4ed, 0x1 + _0x4df4ed / 0x2);
  }
  this["getOutlineColor"]();
  _0x5cf09b["globalAlpha"] = this["dead"]
    ? _0x5cf09b["globalAlpha"] * (0x1 - this["moveUpdF"])
    : _0x5cf09b["globalAlpha"] *
      Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / (0x3e8 * lerpI));
  this["customDraw"](_0x1d9ad7);
  this["flag_hurt"] &&
    ((_0x5cf09b["fillStyle"] = "rgba(255,0,0,0.3)"),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - 0x2),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"]());
  this["drawHealthBar"]();
  _0x5cf09b["restore"]();
  this["afterCustomDraw"]();
};
_0x297890["prototype"]["drawHealthBar"] = function () {
  _0x5cf09b["save"]();
  this["hpBarA"] +=
    0.04 * ((_0x2d5a16 < this["hpBarTimeoutT"] ? 0x1 : 0x0) - this["hpBarA"]);
  if (0.001 < this["hpBarA"]) {
    this["hpPer"] += 0.1 * (this["hpPer_n"] - this["hpPer"]);
    var _0x2058b0 = Math["max"](0x1, this["rad"] / 0x19),
      _0x298a91 = 0x14 * _0x2058b0,
      _0x2b3834 = 0x5 * _0x2058b0,
      _0x2058b0 = -this["rad"] - 0xa * _0x2058b0;
    _0x5cf09b["globalAlpha"] *= this["hpBarA"];
    _0x5cf09b["fillStyle"] = "rgba(0,0,0,0.35)";
    _0x5cf09b["fillRect"](
      0x0 - _0x298a91 / 0x2,
      _0x2058b0 - _0x2b3834 / 0x2,
      _0x298a91,
      _0x2b3834,
    );
    _0x5cf09b["fillStyle"] = "#16D729";
    _0x5cf09b["fillRect"](
      0x0 - _0x298a91 / 0x2,
      _0x2058b0 - _0x2b3834 / 0x2,
      (this["hpPer"] / 0x64) * _0x298a91,
      _0x2b3834,
    );
  }
  _0x5cf09b["restore"]();
  this["id"] == joystickDirArrowAngle && this["drawInfectionBar"]();
};
_0x297890["prototype"]["drawInfectionBar"] = function () {
  this["infectionBarA"] +=
    0.04 *
    ((_0x2d5a16 < this["infectionBarTimeoutT"] ? 0x1 : 0x0) -
      this["infectionBarA"]);
  0.001 < this["infectionBarA"] &&
    ((this["infectionPer"] +=
      0.1 * (this["infectionPer_n"] - this["infectionPer"])),
    this["drawBar"]("red", this["infectionBarA"], this["infectionPer"], 0xa));
};
_0x297890["prototype"]["drawBar"] = function (
  _0x6621e3,
  _0x380f57,
  _0x35bf52,
  _0x8e7476,
) {
  _0x5cf09b["save"]();
  var _0x11be5c = Math["max"](0x1, this["rad"] / 0x19);
  _0x380f57 = 0x14 * _0x11be5c;
  var _0x43b139 = 2.5 * _0x11be5c;
  _0x8e7476 = -this["rad"] - _0x8e7476 * _0x11be5c;
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x5cf09b["fillStyle"] = "rgba(0,0,0,0.35)";
  _0x5cf09b["fillRect"](
    0x0 - _0x380f57 / 0x2,
    _0x8e7476 - _0x43b139 / 0x2,
    _0x380f57,
    _0x43b139,
  );
  _0x5cf09b["globalAlpha"] = 0.7;
  _0x5cf09b["fillStyle"] = _0x6621e3;
  _0x5cf09b["fillRect"](
    0x0 - _0x380f57 / 0x2,
    _0x8e7476 - _0x43b139 / 0x2,
    (_0x35bf52 / 0x64) * _0x380f57,
    _0x43b139,
  );
  _0x5cf09b["restore"]();
};
_0x297890["prototype"]["drawChat"] = function () {
  if (!(0x1 > this["chatLines"]["length"])) {
    _0x5cf09b["save"]();
    _0x5cf09b["font"] = "10px\x20Arial";
    _0x5cf09b["lineWidth"] = 0x1;
    _0x5cf09b["textAlign"] = "center";
    _0x5cf09b["textBaseline"] = "middle";
    for (
      var _0x195eec = 0.01 < this["hpBarA"] ? -0xa : 0x0,
        _0x23bd73 = [],
        _0x12960d = this["chatLines"]["length"] - 0x1;
      0x0 <= _0x12960d;
      _0x12960d--
    ) {
      var _0x2e1e9e = this["chatLines"][_0x12960d],
        _0xa658c2 =
          -0xd * (this["chatLines"]["length"] - 0x1 - _0x12960d) + _0x195eec,
        _0x26809e = _0x2d5a16 > _0x2e1e9e["chatFadeT"] ? 0x0 : 0x1;
      _0x2e1e9e["chatA"] += 0.1 * (_0x26809e - _0x2e1e9e["chatA"]);
      _0x5cf09b["shadowOffsetX"] = 0x0;
      _0x5cf09b["shadowOffsetY"] = 0x0;
      0.02 > _0x2e1e9e["chatA"]
        ? (0.02 > _0x26809e && (_0x2e1e9e["chatTxt"] = ""),
          _0x23bd73["push"](_0x12960d))
        : ((_0x26809e = _0x5cf09b["measureText"](_0x2e1e9e["chatTxt"])[
            "width"
          ]),
          (_0x5cf09b["globalAlpha"] = 0.8 * _0x2e1e9e["chatA"]),
          (_0x5cf09b["fillStyle"] = _0xf59bda(this["curBiome"])),
          _0x5cf09b["fillRect"](
            this["x"] - 0x1 - _0x26809e / 0x2,
            _0xa658c2 + this["y"] - this["rad"] - 0xa - 0x5 - 0x1,
            _0x26809e + 0x2,
            0xc,
          ),
          (_0x5cf09b["fillStyle"] = "#F1C34C"),
          _0x525408 ||
            ((_0x5cf09b["shadowOffsetX"] = 0x1),
            (_0x5cf09b["shadowOffsetY"] = 0x1),
            (_0x5cf09b["shadowColor"] = "black")),
          (_0x5cf09b["globalAlpha"] = _0x2e1e9e["chatA"]),
          _0x5cf09b["fillText"](
            _0x2e1e9e["chatTxt"],
            this["x"],
            _0xa658c2 + this["y"] - this["rad"] - 0xa,
          ));
    }
    for (_0x12960d = 0x0; _0x12960d < _0x23bd73["length"]; _0x12960d++)
      this["chatLines"]["splice"](_0x23bd73[_0x12960d], 0x1);
    _0x5cf09b["restore"]();
  }
};
_0x297890["prototype"]["getOutlineColor"] = function () {
  if (this["alwaysPlainOutline"]) return col_outline_land;
  if (this["isEdibleOutlined"]()) return col_edibleOutline;
  if (
    this["oType"] == cNum_rightClick &&
    0x0 < _0x5d65cd[this["animalType"] - 0x1] &&
    this["id"] != joystickDirArrowAngle
  )
    return col_dangerOutline;
  var _0x113c8d = this["curBiome"];
  if (this["flag_inWater"]) _0x113c8d = _0x355260;
  else if (this["flag_inLava"]) return "#c64a00";
  return _0xf59bda(_0x113c8d);
};
_0x297890["prototype"]["isEdibleOutlined"] = function () {
  return this["oType"] == cNum_rightClick
    ? 0x0 < _0x2b885d[this["animalType"] - 0x1] &&
        this["id"] != joystickDirArrowAngle
    : 0x0 < _0x1915ad[this["oType"] - 0x1];
};
_0x297890["prototype"]["gotChat"] = function (_0x4f17fe) {
  this["chatLines"] &&
    (this["chatLines"]["push"]({
      chatTxt: _0x4f17fe,
      chatFadeT: _0x2d5a16 + 0xfa0,
      chatA: 0x0,
    }),
    0x5 < this["chatLines"]["length"] &&
      this["chatLines"]["splice"](this["chatLines"]["length"] - 0x1, 0x1));
};
_0x297890["prototype"]["drawOutlinedCircle"] = function (_0x199ba3, _0x1d85d8) {
  var _0x1d9e54 = this["getOutlineColor"]();
  (_0x525408 && _0x1d9e54 == col_outline_land) ||
    _0x2da197(0x0, 0x0, this["rad"], _0x1d9e54);
  _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"] - 1.5), _0x1d85d8);
};
_0x297890["prototype"]["onLerpUpdate"] = function (_0x562485) {};
_0x297890["prototype"]["moveUpdate"] = function () {
  var _0x52471e = (_0x2d5a16 - this["updateTime"]) / 0x3e8 / lerpI,
    _0x52471e = 0x0 > _0x52471e ? 0x0 : 0x1 < _0x52471e ? 0x1 : _0x52471e;
  this["dead"] && 0x1 <= _0x52471e && _0x48cc20["push"](this);
  this["onLerpUpdate"](_0x52471e);
  this["x"] = _0x52471e * (this["nx"] - this["ox"]) + this["ox"];
  this["y"] = _0x52471e * (this["ny"] - this["oy"]) + this["oy"];
  this["rad"] += 0.1 * (this["nRad"] - this["rad"]);
  if (void 0x0 != this["angle"]) {
    this.lerpAngle();
  }
  return Math["min"](0x1, _0x52471e);
};
_0x297890["prototype"]["lerpAngle"] = function () {
  var scale = frameDeltaTime / 8.333;
  this["angleDelta"] = _0x3a8f7a(this["angle"], this["nAngle"]) || 0;
  var step = this["angleDelta"] * Math["min"](0.1 * scale, 1);
  this["angle"] += step;
};
_0x297890["prototype"]["readCustomData_onUpdate"] = function (_0x329867) {};
_0x297890["prototype"]["readCustomData_onNewlyVisible"] = function (_0x3835f4) {
  switch (this["oType"]) {
    case o_river:
    case o_poisonBerry:
    case o_meatLarge:
    case o_meatMedium:
    case o_meatSmall:
      this["specType"] = _0x3835f4["readUInt8"]();
  }
  this["oType"] == o_river &&
    ((this["riverSpecT"] = _0x3835f4 = this["specType"]),
    (this["riverFlowSpeedX"] = 0x0 == _0x3835f4 ? 0x1 : -0x1));
};
_0x297890["prototype"]["setObjTypes"] = function (_0xf6a3aa, _0x12f7f9) {
  this["oType"] = _0xf6a3aa;
};
_0x297890["prototype"]["worldUpd_readMsgNewlyVisible"] = function (
  _0x262e16,
  _0x2729b6,
  _0x1b3990,
) {
  this["setObjTypes"](_0x2729b6, _0x1b3990);
  _0x1b3990 = _0x262e16["readUInt32"]();
  var _0x43fd0b = _0x262e16["readUInt16"]() / 0x4,
    _0x43977c = _0x262e16["readUInt16"]() / 0x4,
    _0x4215d4 = _0x262e16["readUInt16"]() / 0x4;
  this["id"] = _0x1b3990;
  this["ox"] = this["x"] = this["nx"] = _0x43977c;
  this["oy"] = this["y"] = this["ny"] = _0x4215d4;
  this["nRad"] = _0x43fd0b;
  this["oRad"] = this["rad"] = 0x0;
  if (
    _0x2729b6 == o_biome_poison ||
    _0x2729b6 == o_biome_volcano ||
    _0x2729b6 == cNum_keyE ||
    _0x2729b6 == o_arcticIce ||
    _0x2729b6 == o_lake ||
    _0x2729b6 == o_abilityGObj ||
    _0x2729b6 == cNum_SBupgrade ||
    _0x2729b6 == o_rockHill ||
    _0x2729b6 == o_fruitTree ||
    _0x2729b6 == o_lakeIsland
  )
    this["animateRadOnSpawn"] = !0x1;
  this["animateRadOnSpawn"] || (this["oRad"] = this["rad"] = _0x43fd0b);
  _0x43fd0b = _0x262e16["readUInt8"]();
  _0x43977c = _0x262e16["readBitGroup"]();
  _0x2729b6 = _0x43977c["getBool"]();
  _0x1b3990 = _0x43977c["getBool"]();
  _0x43977c = _0x43977c["getBool"]();
  this["curBiome"] = _0x43fd0b;
  this["objGetsAngleUpdate"] = _0x43977c;
  _0x43fd0b = null;
  _0x2729b6 && (_0x43fd0b = _0x521331[_0x262e16["readUInt32"]()]);
  _0x43fd0b &&
    ((this["updateTime"] = _0x2d5a16),
    (this["nx"] = this["x"]),
    (this["ny"] = this["y"]),
    (this["ox"] = _0x43fd0b["x"]),
    (this["oy"] = _0x43fd0b["y"]),
    (this["x"] = _0x43fd0b["x"]),
    (this["y"] = _0x43fd0b["y"]));
  _0x1b3990 &&
    ((this["isRectangle"] = !0x0),
    (this["rectW"] = _0x262e16["readUInt16"]()),
    (this["rectH"] = _0x262e16["readUInt16"]()));
  this["objGetsAngleUpdate"] &&
    ((_0x2729b6 = 0x3 * _0x262e16["readUInt8"]()),
    (this["angle"] = _0x52a3b5(
      _0x2729b6 + (this["oType"] == o_abilityGObj ? 0xb4 : 0x5a),
    )));
  this["readCustomData_onNewlyVisible"](_0x262e16);
};
_0x297890["prototype"]["worldUpd_readMsgUpdate"] = function (_0x26a188) {
  var _0x3544e6 = _0x26a188["readUInt16"]() / 0x4,
    _0x24f3b9 = _0x26a188["readUInt16"]() / 0x4,
    _0x55d998 = _0x26a188["readUInt16"]() / 0xa;
  this["specType"] = _0x26a188["readUInt8"]();
  var _0x1e886c = _0x26a188["readBitGroup"](),
    _0x20f48c = _0x1e886c["getBool"](),
    _0x1e886c = _0x1e886c["getBool"]();
  this["updateTime"] = _0x2d5a16;
  this["ox"] = this["x"];
  this["oy"] = this["y"];
  this["nx"] = _0x3544e6;
  this["ny"] = _0x24f3b9;
  this["oRad"] = this["rad"];
  this["nRad"] = _0x55d998;
  this["flag_hurt"] = _0x1e886c;
  _0x20f48c
    ? ((_0x3544e6 = _0x26a188["readUInt8"]()),
      0.001 > this["hpBarA"] && (this["hpPer"] = _0x3544e6),
      (this["hpPer_n"] = _0x3544e6),
      (this["hpBarTimeoutT"] = +new Date() + 0xbb8))
    : (this["hpBarTimeoutT"] = +new Date());
  this["objGetsAngleUpdate"] &&
    ((_0x3544e6 = 0x3 * _0x26a188["readUInt8"]()),
    (this["angle"] = _0x52a3b5(
      _0x3544e6 + (this["oType"] == o_abilityGObj ? 0xb4 : 0x5a),
    )));
  this["readCustomData_onUpdate"](_0x26a188);
  this["firstPosUpd"] = !0x1;
};
_0x297890["prototype"]["killerId"] = 0x0;
_0x297890["prototype"]["worldUpd_readMsgRemovedObj"] = function (_0x3fa5c8) {
  this["killerId"] =
    0x0 < _0x3fa5c8["readUInt8"]() ? _0x3fa5c8["readUInt32"]() : 0x0;
  _0x3fa5c8 = 0x0 < this["killerId"] ? _0x521331[this["killerId"]] : void 0x0;
  this["dead"] = !0x0;
  this["updateTime"] = _0x2d5a16;
  this["oType"] == o_abilityGObj
    ? ((this["ox"] = this["x"]),
      (this["oy"] = this["y"]),
      (this["nx"] = this["x"]),
      (this["ny"] = this["y"]))
    : _0x3fa5c8
      ? ((this["ox"] = this["x"]),
        (this["oy"] = this["y"]),
        (this["oRad"] = this["rad"]),
        (this["nx"] = _0x3fa5c8["nx"]),
        (this["ny"] = _0x3fa5c8["ny"]),
        (this["nRad"] = Math["min"](this["rad"], _0x3fa5c8["rad"])),
        (this["hp_n"] = 0x0))
      : ((this["ox"] = this["x"]),
        (this["oy"] = this["y"]),
        (this["oRad"] = this["rad"]),
        (this["nx"] = this["x"]),
        (this["ny"] = this["y"]),
        (this["nRad"] = 0x0));
};
_0x297890["prototype"]["updateZ"] = function () {
  switch (this["oType"]) {
    case cNum_leftClick:
      this["z"] = -0xdc;
      break;
    case o_biome_desert:
    case o_biome_arctic:
      this["z"] = -0xd2;
      break;
    case o_biome_volcano:
    case o_biome_poison:
      this["z"] = -0xd1;
      break;
    case o_beach:
      this["z"] = -0xca;
      break;
    case o_biome_ocean_extraWater:
      this["z"] = -0xc9;
      break;
    case o_river:
      this["z"] = -0x9f;
      break;
    case o_lake:
    case o_lavaLake:
    case o_bog:
      this["z"] = -0xa0;
      break;
    case o_biome_ocean:
    case cNum_keyE:
      this["z"] = -0x9e;
      break;
    case o_volcano:
      this["z"] = -0x9e;
      break;
    case o_arcticIce:
      this["z"] = -0x9c;
      break;
    case cNum_SBdowngrade:
      this["z"] = -0x9b;
      break;
    case o_lakeIsland:
      this["z"] = -0x9a;
      break;
    case o_abilityGObj:
      if (
        this["type"] == ability_eagleAttack ||
        this["type"] == ability_falconAttack ||
        this["type"] == ability_owlAttack ||
        this["type"] == ability_targetCircle ||
        this["type"] == ability_bearSlash
      ) {
        this["z"] = 0x186a2;
        break;
      }
      this["type"] == ability_iceSlide ||
      this["type"] == ability_clawSlash ||
      this["type"] == ability_backLegKick ||
      this["type"] == ability_whaleTailHit ||
      this["type"] == ability_elephantTrunkSmack ||
      this["type"] == ability_crabSmash ||
      this["type"] == ability_crocWaterGrab ||
      this["type"] == ability_boaSuffocate ||
      this["type"] == ability_sabertoothJawAttack ||
      this["type"] == ability_trexShake ||
      this["type"] == ability_tigerSlash ||
      this["type"] == ability_pounce ||
      this["type"] == ability_giraffeStomp ||
      this["type"] == ability_zebraKick ||
      this["type"] == ability_sharkBite ||
      this["type"] == ability_fart
        ? (this["z"] = 0x2711)
        : this["type"] == ability_orcaWave
          ? (this["z"] = 0x3ea)
          : this["type"] == ability_waterSplash
            ? (this["z"] = 0x2711)
            : this["type"] == ability_pelican
              ? 0x1 == this["specType"]
                ? (this["z"] = 0x2711)
                : 0x2 == this["specType"] && (this["z"] = 0x3f5)
              : (this["z"] = -0x98);
      break;
    case o_hidingHoleOcean:
      this["z"] = -0x96;
      break;
    case fight_bestOf9:
      this["z"] = -0x65;
      break;
    case cNum_watershoot:
      this["z"] = -0x64;
      break;
    case o_antHill:
    case o_healingStone:
      this["z"] = -0x63;
      break;
    case cNum_SBupgrade:
      this["z"] = 0x3e7;
      break;
    case o_quill:
    case o_fruitTree:
      this["z"] = 0x3e8;
      break;
    case o_honeyComb:
      this["z"] = 0x3ea;
      break;
    case o_beeHive:
    case o_rockHill:
      this["z"] = 0x3ea;
      break;
    case o_spiderWeb:
      this["z"] = 0x3eb;
      break;
    case o_berryBush:
    case o_planktonBush:
      this["z"] = 0x3ea + this["rad"];
      break;
    case cNum_keyD:
      this["z"] = 0x2710;
      break;
    case o_waterDrop:
      this["z"] = 0x3f7;
      break;
    case o_coconut:
    case o_banana:
      this["z"] = 0x3ee;
      break;
    case o_fireTornado:
      this["z"] = 0x3fc;
      break;
    case o_fireBall:
    case o_poisonBall:
      this["z"] = 0x3ee;
      break;
    case cNum_rightClick:
      if (this["flag_eff_grabbedByFlytrap"]) {
        this["z"] = 0x44c + this["rad"];
        break;
      }
      if (this["flag_eff_tossedInAir"]) {
        this["z"] = 0x4b0 + this["rad"];
        break;
      }
      this["flag_flying"]
        ? ((this["z"] = 0x186a0 + this["rad"]),
          this["flag_isGrabbed"]
            ? (this["z"] -= this["rad"])
            : ((this["z"] += this["rad"]),
              0x64 == this["specType2"] && (this["z"] = 0x3f6)))
        : (this["z"] =
            this["flag_underWater"] ||
            (this["flag_usingAbility"] && this["animalType"] == a_mole)
              ? -0x64
              : !this["flag_usingAbility"] ||
                  (this["animalType"] != a_eagle &&
                    this["animalType"] != a_pelican)
                ? (this["flag_canClimbHill"] &&
                    this["animalType"] != a_gazelle) ||
                  this["animalType"] == a_bear ||
                  this["animalType"] == a_rhino ||
                  this["animalType"] == a_gorilla ||
                  this["animalType"] == a_polarBear ||
                  this["animalType"] == a_crab ||
                  this["animalType"] == a_turtle ||
                  this["animalType"] == a_seal ||
                  this["animalType"] == a_walrus ||
                  this["animalType"] == a_yeti ||
                  this["animalType"] == a_sabertoothTiger ||
                  this["animalType"] == a_boaConstrictor ||
                  this["animalType"] == a_giantSpider
                  ? 0x3e8 + this["rad"]
                  : this["animalType"] == a_blackDragon
                    ? 0x3f1 + this["rad"]
                    : this["animalType"] == a_trex
                      ? 0x3f0 +
                        (this["flag_usingAbility"] ? 0x1 : 0x0) +
                        this["rad"]
                      : this["animalType"] == a_dragn
                        ? 0x3ef
                        : 1.5 * this["rad"]
                : 0x2711 + this["rad"]);
      break;
    default:
      this["z"] = this["rad"];
  }
};
function _0x297890(_0x289099) {
  this["oType"] = _0x289099;
  this["rPer"] = _0x2c2f26(0x0, 0x1);
  this["updateTime"] = this["spawnTime"] = _0x2d5a16;
  this["firstPosUpd"] = !0x0;
  this["chatLines"] = [];
  switch (this["oType"]) {
    case o_berry:
    case o_banana:
    case o_raspberry:
    case o_pear:
    case o_coconut:
    case o_water:
    case o_fireBall:
    case o_poisonBall:
    case o_spiderWeb:
    case o_mushroom:
    case o_bigMushroom:
    case o_lillypad:
    case cNum_watershoot:
    case o_hidingHoleOcean:
    case fight_bestOf9:
    case o_plankton:
    case o_seaweed:
    case o_starfish:
    case o_kelp:
    case o_clam:
    case o_conchShell:
    case o_cloudBerry:
    case o_arcticNut:
    case o_carrot:
    case o_poisonBerry:
    case o_watermelon:
    case o_watermelonSlice:
    case o_meatSmall:
    case o_meatMedium:
    case o_meatLarge:
    case o_egg:
    case o_ostrichEgg:
    case o_quill:
    case o_beeHive:
    case o_honeyComb:
      this["doesDrawEffectScale"] = !0x0;
  }
  if (
    this["oType"] == cNum_watershoot ||
    this["oType"] == fight_bestOf9 ||
    this["oType"] == o_hidingHoleOcean ||
    this["oType"] == o_spiderWeb
  )
    this["drawEffectScale_Slow"] = !0x0;
}
window["GameObj"] = _0x297890;
var _0x4b10e9 = _0x11ec7b,
  _0x589c0f = _0x297890;
_0x4b10e9["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4b10e9["prototype"]["constructor"] = _0x4b10e9;
function _0x11ec7b() {
  this["objs"] = [];
  this["updateZ"] = function () {
    0x0 < this["objs"]["length"] &&
      (this["objs"][0x0]["updateZ"](), (this["z"] = this["objs"][0x0]["z"]));
  };
  this["draw"] = function () {
    for (var _0x248d89 = 0x0; _0x248d89 < this["objs"]["length"]; _0x248d89++) {
      var _0x2fb2be = this["objs"][_0x248d89];
      _0x2fb2be["draw"](!0x0);
    }
    for (_0x248d89 = 0x0; _0x248d89 < this["objs"]["length"]; _0x248d89++)
      ((_0x2fb2be = this["objs"][_0x248d89]), _0x2fb2be["draw"](!0x1));
  };
  this["addBatchedObj"] = function (_0x4ef4f2) {
    0x0 == this["objs"]["length"] &&
      ((this["oType"] = _0x4ef4f2["oType"]), (this["objs"] = []));
    this["objs"]["push"](_0x4ef4f2);
  };
}
window["GameObjBatchDraw"] = _0x11ec7b;
a_mouse = 0x1;
a_rabbit = 0x2;
a_pig = 0x3;
a_fox = 0x4;
a_deer = 0x5;
a_mole = 0x6;
a_zebra = 0x7;
a_lion = 0x8;
a_bigCat = 0x9;
a_bear = 0xa;
a_croc = 0xb;
a_rhino = 0xc;
a_hippo = 0xd;
a_dragn = 0xe;
a_shrimp = 0xf;
a_trout = 0x10;
a_crab = 0x11;
a_squid = 0x12;
a_shark = 0x13;
a_stingray = 0x14;
a_turtle = 0x15;
a_seaHorse = 0x16;
a_jellyFish = 0x17;
a_kraken = 0x18;
a_pufferFish = 0x19;
a_killerWhale = 0x1a;
a_swordfish = 0x1b;
a_gorilla = 0x1c;
a_octopus = 0x1d;
a_wolf = 0x1e;
a_arcticHare = 0x1f;
a_yeti = 0x20;
a_chipmunk = 0x21;
a_muskox = 0x22;
a_penguin = 0x23;
a_polarBear = 0x24;
a_seal = 0x25;
a_snowLeopard = 0x26;
a_walrus = 0x27;
a_reindeer = 0x28;
a_arcticFox = 0x29;
a_wolverine = 0x2a;
a_mammoth = 0x2b;
a_donkey = 0x2c;
a_snail = 0x2d;
a_blackDragon = 0x2e;
a_sabertoothTiger = 0x2f;
a_elephant = 0x30;
a_blueWhale = 0x31;
a_cobra = 0x32;
a_boaConstrictor = 0x33;
a_giantSpider = 0x34;
a_trex = 0x35;
a_tiger = 0x36;
a_giraffe = 0x37;
a_eagle = 0x38;
a_hedgehog = 0x39;
a_duck = 0x3a;
a_duckling = 0x3b;
a_lemming = 0x3c;
a_kingCrab = 0x3d;
a_frog = 0x3e;
a_ostrich = 0x3f;
a_pelican = 0x40;
a_falcon = 0x41;
a_snowyOwl = 0x42;
a_honeyBee = 0x43;
a_phoenix = 0x44;
a_ostrichBaby = 0x45;
a_seaMonster = 0x46;
a_landMonster = 0x47;
a_iceMonster = 0x48;
a_dinoMonster = 0x49;
a_pigeon = 0x4a;
a_toucan = 0x4b;
a_macaw = 0x4c;
a_flamingo = 0x4d;
a_cassowary = 0x4e;
a_chicken = 0x4f;
a_woodpecker = 0x50;
a_peacock = 0x51;
a_kangarooRat = 0x52;
a_desertChipmunk = 0x53;
a_meerkat = 0x54;
a_gazelle = 0x55;
a_armadillo = 0x56;
a_fennecFox = 0x57;
a_camel = 0x58;
a_warthog = 0x59;
a_hyena = 0x5a;
a_rattleSnake = 0x5b;
a_vulture = 0x5c;
a_bison = 0x5d;
a_komodoDragon = 0x5e;
a_giantScorpion = 0x5f;
a_pterodactyl = 0x60;
a_gobiBear = 0x61;
a_blackWidow = 0x62;
a_bulletAnt = 0x63;
infoForAnimalType = function (_0x679d7f) {
  var _0x449947 = {};
  switch (_0x679d7f) {
    case a_snail:
      _0x449947["aniName"] = "Snail";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "You're a super slow snail!";
      _0x449947["aniCol"] = "#fcc02b";
      _0x449947["skinName"] = "snail";
      break;
    case a_mouse:
      _0x449947["aniName"] = "Mouse";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "";
      _0x449947["aniCol"] = "#9BA9B9";
      _0x449947["skinName"] = "mouse";
      break;
    case a_rabbit:
      _0x449947["aniName"] = "Rabbit";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to RABBIT! \nPress W to burrow a hole to hide in!";
      _0x449947["aniCol"] = "#AA937E";
      _0x449947["skinName"] = "rabbit";
      break;
    case a_pig:
      _0x449947["aniName"] = "Pig";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20PIG!\x0a\x20Pigs\x20move\x20FAST\x20through\x20MUD!\x20(Can\x20use\x20\x27stink\x27\x20on\x20mud/\x20hiding\x20holes!)";
      _0x449947["aniCol"] = "#DD6BD4";
      _0x449947["skinName"] = "pig";
      break;
    case a_fox:
      _0x449947["aniName"] = "Fox";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to FOX! ,\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
      _0x449947["aniCol"] = "#FF9D43";
      _0x449947["skinName"] = "fox";
      break;
    case a_deer:
      _0x449947["aniName"] = "Deer";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to DEER! \nPress W to dig up food! \nDig in mud for better food!\n Hint:Check water areas for new food sources!";
      _0x449947["aniCol"] = "#C4773E";
      _0x449947["skinName"] = "deer";
      break;
    case a_mole:
      _0x449947["aniName"] = "Mole";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20MOLE!\x0a\x20Hold\x20W\x20to\x20dig\x20underground!\x0aGo\x20under\x20anything,\x20do\x20surprise\x20attacks!";
      _0x449947["aniCol"] = "#4C4A45";
      _0x449947["skinName"] = "mole";
      break;
    case a_zebra:
      _0x449947["aniName"] = "Zebra";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to ZEBRA! \nPress W to kick side ways!";
      _0x449947["aniCol"] = "#FFFFFF";
      _0x449947["skinName"] = "zebra";
      break;
    case a_lion:
      _0x449947["aniName"] = "Lion";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to LION!\n Press W to release a mighty ROAR (Rawr!)!";
      _0x449947["aniCol"] = "#f8c923";
      _0x449947["skinName"] = "lion";
      break;
    case a_bigCat:
      _0x449947["aniName"] = "CHEETAH";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20CHEETAH!\x0a\x20Press\x20W\x20to\x20get\x20a\x20speed\x20boost!\x20(Every\x208\x20seconds)!";
      _0x449947["aniCol"] = "#CAC05B";
      _0x449947["skinName"] = "bigcat/cheetah";
      break;
    case a_bear:
      _0x449947["aniName"] = "Bear";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20BEAR!\x0a\x20Bears\x20climb\x20through\x20green\x20hills!\x20(Press\x20W\x20to\x20use\x20your\x20claw!)";
      _0x449947["aniCol"] = "#99591C";
      _0x449947["skinName"] = "bear";
      break;
    case a_croc:
      _0x449947["aniName"] = "Croc";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to CROCODILE!\n Press W to bite and drag around animals! \n+ (Now hide in water spots)+ Swim well in Mud, Lakes & Oceans!";
      _0x449947["aniCol"] = "#30F51C";
      _0x449947["skinName"] = "croc";
      break;
    case a_hippo:
      _0x449947["aniName"] = "Hippo";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to HIPPO!\nHippos are great swimmers, dominate the Lakes/Oceans/Mud!";
      _0x449947["aniCol"] = "#945A99";
      _0x449947["skinName"] = "hippo";
      break;
    case a_rhino:
      _0x449947["aniName"] = "Rhino";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to RHINO!\n Press W to CHARGE with your mighty horn!";
      _0x449947["aniCol"] = "#94a3a9";
      _0x449947["skinName"] = "rhino";
      break;
    case a_shrimp:
      _0x449947["aniName"] = "Shrimp";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "";
      _0x449947["aniCol"] = "#f88e37";
      _0x449947["skinName"] = "shrimp";
      break;
    case a_trout:
      _0x449947["aniName"] = "Trout";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to TROUT!\nHint: Hold Left-click to RUN! (Uses extra water)";
      _0x449947["aniCol"] = "#ac8686";
      _0x449947["skinName"] = "trout";
      break;
    case a_crab:
      _0x449947["aniName"] = "Crab";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to CRAB!\n Crabs can survive on dry land!\n (On land, Press W to go into your shell!)";
      _0x449947["aniCol"] = "#bf2408";
      _0x449947["skinName"] = "crab";
      break;
    case a_squid:
      _0x449947["aniName"] = "Squid";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to SQUID!\n Squids can use INK when injured (press W!) \n+ you can hide in plankton bushes!";
      _0x449947["aniCol"] = "#40dda4";
      _0x449947["skinName"] = "squid";
      break;
    case a_shark:
      _0x449947["aniName"] = "Shark";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to SHARK!\n A vicious predator of the oceans!";
      _0x449947["aniCol"] = "#999fc6";
      _0x449947["skinName"] = "shark";
      break;
    case a_seaHorse:
      _0x449947["aniName"] = "Sea-horse";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20SEA\x20HORSE!\x0a\x20An\x20agile\x20hunter!";
      _0x449947["aniCol"] = "#73BE2F";
      _0x449947["skinName"] = "seahorse";
      break;
    case a_jellyFish:
      _0x449947["aniName"] = "Jellyfish";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to JELLYFISH!\n A slowly-turning animal that can grow quite large!";
      _0x449947["aniCol"] = "#FDB9BA";
      _0x449947["skinName"] = "jellyfish";
      break;
    case a_turtle:
      _0x449947["aniName"] = "Turtle";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to TURTLE!\n Lives well on land & water! (On land, Press W to go into your shell!)";
      _0x449947["aniCol"] = "#502E1A";
      _0x449947["skinName"] = "turtle";
      break;
    case a_stingray:
      _0x449947["aniName"] = "Stringray";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to STINGRAY!\n Use electic shock (Release W key!) to shock animals! \n(Takes time to recharge)";
      _0x449947["aniCol"] = "#164336";
      _0x449947["skinName"] = "stingray";
      break;
    case a_kraken:
      _0x449947["aniName"] = "The Kraken";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to THE KRAKEN!\n Terrorize the oceans, and be feared by all!\n (Release W to use whirlpool ability!)";
      _0x449947["aniCol"] = "#64a034";
      _0x449947["skinName"] = "kraken";
      break;
    case a_pufferFish:
      _0x449947["aniName"] = "Pufferfish";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to PUFFERFISH!\n (Hold W to inflate- become spiky, and dangerous to touch!)";
      _0x449947["aniCol"] = "#6C5C2C";
      _0x449947["skinName"] = "pufferfish";
      break;
    case a_killerWhale:
      _0x449947["aniName"] = "Killer\x20Whale";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20Killer\x20Whale!\x20\x0aWhales\x20blow\x20out\x20water\x20when\x20diving!\x20(And\x20sometimes\x20other\x20loot!)";
      _0x449947["aniCol"] = "#141414";
      _0x449947["skinName"] = "killerwhale";
      break;
    case a_swordfish:
      _0x449947["aniName"] = "Swordfish";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n (Press W to rush with your sharp nose!)";
      _0x449947["aniCol"] = "#689CD7";
      _0x449947["skinName"] = "swordfish";
      break;
    case a_gorilla:
      _0x449947["aniName"] = "Gorilla";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\x0a\x20Gorillas\x20are\x20very\x20fast\x20on\x20hills/trees!\x0a\x20Press\x20W\x20to\x20throw\x20bananas!\x20(from\x20trees)";
      _0x449947["aniCol"] = "#323232";
      _0x449947["skinName"] = "gorilla";
      break;
    case a_octopus:
      _0x449947["aniName"] = "Octopus";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Octopus!\nHold W to use your 'Disguise' ability!\n(Hint: wait for prey to bite you- they get stunned!)";
      _0x449947["aniCol"] = "#ff8340";
      _0x449947["skinName"] = "octopus";
      break;
    case a_dragn:
      _0x449947["aniName"] = "Dragon";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\n (You're amazing!) \nFly over everything, Hold W to shoot fire!";
      _0x449947["aniCol"] = "#22FF8A";
      _0x449947["skinName"] = "dragon";
      break;
    case a_blackDragon:
      _0x449947["aniName"] = "Black\x20Dragon";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\x0a\x20Black\x20dragons\x20drink\x20lava\x20instead\x20of\x20water!\x20Black\x20dragons\x20only\x20heal\x20on\x20healing\x20stones/lava!";
      _0x449947["aniCol"] = "black";
      _0x449947["skinName"] = "blackdragon";
      break;
    case a_giantSpider:
      _0x449947["aniName"] = "Giant\x20Spider";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Place web around the game to catch prey!";
      _0x449947["aniCol"] = "black";
      _0x449947["skinName"] = "giantSpider";
      break;
    case a_cobra:
      _0x449947["aniName"] = "Cobra";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Hold W to Spit venom, and poison animals with your bite!";
      _0x449947["aniCol"] = "black";
      _0x449947["skinName"] = "cobra";
      break;
    case a_boaConstrictor:
      _0x449947["aniName"] = "Boa\x20Constrictor";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\n Coil and suffocate other animals!";
      _0x449947["aniCol"] = "black";
      _0x449947["skinName"] = "boaConstrictor";
      break;
    case a_trex:
      _0x449947["aniName"] = "T-REX";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "\x20The\x20Dinosaur!\x0a\x20This\x20ancient\x20dinosaur\x20has\x20powerful\x20jaws\x20that\x20can\x20drag\x20prey\x20around!!";
      _0x449947["aniCol"] = "#862A2A";
      _0x449947["skinName"] = "trex";
      break;
    case a_tiger:
      _0x449947["aniName"] = "Tiger";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Tiger!\n Tigers can launch an ambush attack (HOLD W to grow a bush) Release to attack!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "tiger";
      break;
    case a_giraffe:
      _0x449947["aniName"] = "Giraffe";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Giraffe!\nGiraffe have huge legs and stomp anyone in their way!";
      _0x449947["aniCol"] = "#E9BD23";
      _0x449947["skinName"] = "giraffe";
      break;
    case a_eagle:
      _0x449947["aniName"] = "Eagle";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Eagle!\nEagles can fly up other animals in the air! !\n";
      _0x449947["aniCol"] = "#5b400d";
      _0x449947["skinName"] = "eagle";
      break;
    case a_arcticFox:
      _0x449947["aniName"] = "Arctic Fox";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
      _0x449947["aniCol"] = "#CFCFCF";
      _0x449947["skinName"] = "arctic/arcticfox";
      break;
    case a_arcticHare:
      _0x449947["aniName"] = "Arctic\x20Hare";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\x0a\x20\x0aPress\x20W\x20to\x20burrow\x20a\x20hole\x20to\x20hide\x20in!";
      _0x449947["aniCol"] = "#D5D5D5";
      _0x449947["skinName"] = "arctic/arctichare";
      break;
    case a_yeti:
      _0x449947["aniName"] = "The Yeti!";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\n So it really exists... \n Hold W to turn into snow, release W to freeeeeze!";
      _0x449947["aniCol"] = "#839eb5";
      _0x449947["skinName"] = "arctic/yeti";
      break;
    case a_chipmunk:
      _0x449947["aniName"] = "Chipmunk";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "";
      _0x449947["aniCol"] = "#A77C30";
      _0x449947["skinName"] = "arctic/chipmunk";
      break;
    case a_muskox:
      _0x449947["aniName"] = "Muskox";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Press W to charge with your horns! \nPlus move decently on ice!";
      _0x449947["aniCol"] = "#231f18";
      _0x449947["skinName"] = "arctic/muskox";
      break;
    case a_penguin:
      _0x449947["aniName"] = "Penguin";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\x0a\x20Left-click\x20to\x20run!\x0a\x20(HOLD\x20W\x20to\x20slide\x20FAST\x20on\x20ice)!";
      _0x449947["aniCol"] = "#FFFFFF";
      _0x449947["skinName"] = "arctic/penguin";
      break;
    case a_polarBear:
      _0x449947["aniName"] = "Polar\x20Bear";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\x0a\x20Polar\x20bears\x20can\x20climb\x20hills!\x20\x0a+\x20They\x27re\x20amazing\x20swimmers!";
      _0x449947["aniCol"] = "#e4e4e4";
      _0x449947["skinName"] = "arctic/polarbear";
      break;
    case a_seal:
      _0x449947["aniName"] = "Seal";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Seals can slide on ice (Hold W) + can climb hills (rocks too!)";
      _0x449947["aniCol"] = "#cfcfcf";
      _0x449947["skinName"] = "arctic/seal";
      break;
    case a_snowLeopard:
      _0x449947["aniName"] = "Snow leopard";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Press W to get a speed boost! (Every 8 seconds)!";
      _0x449947["aniCol"] = "#cfcfcf";
      _0x449947["skinName"] = "arctic/snowleopard";
      break;
    case a_walrus:
      _0x449947["aniName"] = "Walrus";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n You can slide on ice (Hold W) + can climb hills (rocks too!)";
      _0x449947["aniCol"] = "#633838";
      _0x449947["skinName"] = "arctic/walrus";
      break;
    case a_reindeer:
      _0x449947["aniName"] = "Reindeer";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\x0a\x20Press\x20W\x20to\x20dig\x20up\x20food!\x20\x0a\x20Your\x20sharp\x20hooves\x20let\x20you\x20turn\x20very\x20well\x20on\x20ice!";
      _0x449947["aniCol"] = "#a68976";
      _0x449947["skinName"] = "arctic/reindeer";
      break;
    case a_wolf:
      _0x449947["aniName"] = "Wolf";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\x0a\x20Wolf\x20paws\x20turn\x20very\x20well\x20on\x20ice!\x0a\x20Press\x20W\x20to\x20howl!";
      _0x449947["aniCol"] = "#6B6B6B";
      _0x449947["skinName"] = "arctic/wolf";
      break;
    case a_wolverine:
      _0x449947["aniName"] = "Wolverine";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\n Press W to Let out a Powerful GROWL! (Knocks back prey!)";
      _0x449947["aniCol"] = "#843A0F";
      _0x449947["skinName"] = "arctic/wolverine";
      break;
    case a_mammoth:
      _0x449947["aniName"] = "Mammoth";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x449947["aniName"] +
        "!\n Press W to roll snowballs with your trunk!\n The bigger the snowball gets, the longer the freeze!";
      _0x449947["aniCol"] = "#9d4717";
      _0x449947["skinName"] = "arctic/mammoth";
      break;
    case a_donkey:
      _0x449947["aniName"] = "Donkey";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\n Press W to Kick any animal behind you";
      _0x449947["aniCol"] = "#8c7c64";
      _0x449947["skinName"] = "donkey";
      break;
    case a_sabertoothTiger:
      _0x449947["aniName"] = "Sabertooth Tiger";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20Sabertooth\x20Tiger!\x0aSabertooth\x20Tigers\x20are\x20great\x20swimmers,\x20dominate\x20the\x20Lakes/Oceans/Mud!";
      _0x449947["aniCol"] = "#945A99";
      _0x449947["skinName"] = "sabertoothtiger";
      break;
    case a_elephant:
      _0x449947["aniName"] = "Elephant";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to " +
        _0x449947["aniName"] +
        "!\x0a\x20Use\x20your\x20long\x20trunk\x20to\x20attack\x20and\x20eat\x20food!";
      _0x449947["aniCol"] = "#945A99";
      _0x449947["skinName"] = "elephant";
      break;
    case a_blueWhale:
      _0x449947["aniName"] = "Blue Whale";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20Blue\x20Whale!\x0a\x20Smash\x20with\x20your\x20powerful\x20tail!";
      _0x449947["aniCol"] = "#945A99";
      _0x449947["skinName"] = "bluewhale";
      break;
    case a_duckling:
      _0x449947["aniName"] = "Duckling";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "UPGRADED to a DUCK!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "duck/duckling";
      break;
    case a_hedgehog:
      _0x449947["aniName"] = "Hedgehog";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Hedgehog!\n (Hold W to become spiky, and dangerous to touch!)";
      _0x449947["aniCol"] = "#5b400d";
      _0x449947["skinName"] = "hedgehog";
      break;
    case a_kingCrab:
      _0x449947["aniName"] = "King Crab";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "UPGRADED to a KING CRAB!";
      _0x449947["aniCol"] = "#971f0e";
      _0x449947["skinName"] = "kingcrab";
      break;
    case a_lemming:
      _0x449947["aniName"] = "Lemming";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "";
      _0x449947["aniCol"] = "#A77C30";
      _0x449947["skinName"] = "arctic/lemming";
      break;
    case a_frog:
      _0x449947["aniName"] = "Frog";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "UPGRADED\x20to\x20Frog!!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "frog/frog";
      break;
    case a_ostrich:
      _0x449947["aniName"] = "Ostrich";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Ostrich! Lay eggs to hatch babies! \nCommand babies by placing your crosshair (right-click/W)-\n They can attack prey!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "ostrich/ostrich";
      break;
    case a_pelican:
      _0x449947["aniName"] = "Pelican";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Pelican! \nPick up water (and prey!) in your mouth,\nfly, and drop water on prey! (press W again)";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "pelican/pelican";
      break;
    case a_falcon:
      _0x449947["aniName"] = "Falcon";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED to Falcon! \nFly, and do a powerful dive attack! Aim it well.";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "falcon/falcon";
      break;
    case a_snowyOwl:
      _0x449947["aniName"] = "Snowy\x20Owl";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20Snowy\x20Owl!\x0a\x20Aim\x20the\x20crosshair,\x20\x0a\x20right\x20click/W\x20when\x20it\x27s\x20on\x20top\x20of\x20prey,\x20to\x20attack!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "snowyowl/snowyowl";
      break;
    case a_ostrichBaby:
      _0x449947["aniName"] = "Baby Ostrich";
      _0x449947["aniDesc"] = "";
      _0x449947["upgradeText"] = "UPGRADED to Baby Ostrich!!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "ostrich/baby-ostrich";
      break;
    case a_phoenix:
      _0x449947["aniName"] = "Phoenix";
      _0x449947["upgradeText"] =
        "UPGRADED to Phoenix!\nCreate powerful fire tornados to burn your enemies alive!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "phoenix/phoenix";
      break;
    case a_seaMonster:
      _0x449947["aniName"] = "Sea Monster";
      _0x449947["upgradeText"] = "UPGRADED\x20to\x20Sea\x20Monster!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "seamonster";
      break;
    case a_landMonster:
      _0x449947["aniName"] = "Land Monster";
      _0x449947["upgradeText"] = "UPGRADED to Land Monster!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "landmonster";
      break;
    case a_iceMonster:
      _0x449947["aniName"] = "Ice\x20Monster";
      _0x449947["upgradeText"] = "UPGRADED to Ice Monster!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "icemonster";
      break;
    case a_dinoMonster:
      _0x449947["aniName"] = "Dino Monster";
      _0x449947["upgradeText"] = "UPGRADED\x20to\x20Dino\x20Monster!";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "dinomonster";
      break;
    case a_pigeon:
      _0x449947["aniName"] = "Pigeon";
      _0x449947["upgradeText"] = "UPGRADED to Pigeon!\nHold W to fly around. ";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "pigeon/pigeon";
      break;
    case a_toucan:
      _0x449947["aniName"] = "Toucan";
      _0x449947["upgradeText"] =
        "UPGRADED\x20to\x20Toucan!\x0aHold\x20W\x20to\x20fly\x20around.\x20";
      _0x449947["aniCol"] = "#FF9000";
      _0x449947["skinName"] = "toucan/toucan";
      break;
    default:
      ((_0x449947["aniName"] = "(Animal)"),
        (_0x449947["aniDesc"] = ""),
        (_0x449947["aniCol"] = "#000000"),
        (_0x449947["upgradeText"] = "UPGRADED!"));
  }
  return _0x449947;
};
function _0x426383() {}
var _0x4c36e0 = _0x9928bf,
  _0x589c0f = _0x297890;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x9928bf["prototype"]["abilityType"] = ability_none;
_0x9928bf["prototype"]["showHalloweenSkins"] = !0x0;
_0x9928bf["prototype"]["updateZ"] = function () {
  this["abilityType"] == ability_eagleAttack ||
  this["abilityType"] == ability_falconAttack ||
  this["abilityType"] == ability_owlAttack ||
  this["abilityType"] == ability_targetCircle ||
  this["abilityType"] == ability_bearSlash ||
  this["abilityType"] == ability_blackDragonTailSlap ||
  this["abilityType"] == ability_gobiBear
    ? (this["z"] = 0x186a2)
    : this["abilityType"] == ability_gobiBear ||
        this["abilityType"] == ability_bearSlash ||
        this["abilityType"] == ability_iceSlide ||
        this["abilityType"] == ability_clawSlash ||
        this["abilityType"] == ability_backLegKick ||
        this["abilityType"] == ability_whaleTailHit ||
        this["abilityType"] == ability_elephantTrunkSmack ||
        this["abilityType"] == ability_crabSmash ||
        this["abilityType"] == ability_crocWaterGrab ||
        this["abilityType"] == ability_boaSuffocate ||
        this["abilityType"] == ability_sabertoothJawAttack ||
        this["abilityType"] == ability_trexShake ||
        this["abilityType"] == ability_tigerSlash ||
        this["abilityType"] == ability_pounce ||
        this["abilityType"] == ability_giraffeStomp ||
        this["abilityType"] == ability_zebraKick ||
        this["abilityType"] == ability_sharkBite ||
        this["abilityType"] == ability_fart
      ? (this["z"] = 0x2711)
      : this["abilityType"] == ability_orcaWave
        ? (this["z"] = 0x3ea)
        : this["abilityType"] == ability_waterSplash
          ? (this["z"] = 0x2711)
          : this["abilityType"] == ability_pelican
            ? 0x1 == this["specType"]
              ? (this["z"] = 0x2711)
              : 0x2 == this["specType"] && (this["z"] = 0x3f5)
            : (this["z"] =
                this["abilityType"] == ability_blackWidow ? 0x3f5 : -0x98);
  this["abilityType"] == ability_flytrap &&
    (this["z"] = 0x2 == this["specType"] ? 0x2710 - this["rad"] : 0x3e9);
};
_0x9928bf["prototype"]["customDraw"] = function (_0x44af44) {
  switch (this["abilityType"]) {
    case ability_ostrich:
    case ability_hedgehogAttack:
      break;
    case ability_yetiTransform:
      _0x5cf09b["save"]();
      var _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.4 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#7EBCC0");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x5cf09b["strokeStyle"] = "white";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["translate"](-0x5, -0.7 * this["rad"]);
      _0x5cf09b["moveTo"](0x0, -0xa);
      _0x5cf09b["lineTo"](0x0, 0xa);
      _0x5cf09b["moveTo"](-0xa, -0xa);
      _0x5cf09b["lineTo"](0xa, 0xa);
      _0x5cf09b["moveTo"](0xa, -0xa);
      _0x5cf09b["lineTo"](-0xa, 0xa);
      _0x5cf09b["moveTo"](-0xa, 0x0);
      _0x5cf09b["lineTo"](0xa, 0x0);
      _0x5cf09b["lineWidth"] = 0x3;
      _0x5cf09b["stroke"]();
      _0x5cf09b["restore"]();
      break;
    case ability_extraBoost:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#755A2A");
      _0x5cf09b["restore"]();
      break;
    case ability_sabertoothJawAttack:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("img/ability_sabertoothJawAttack.png"))) {
        var _0x255fac = Math["min"](
          0x1,
          (_0x2d5a16 - this["spawnTime"]) / 0xc8,
        );
        _0x44af44 = this["rad"] - 2.5;
        _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
        _0x5cf09b["drawImage"](
          _0x5a014a,
          0x0,
          0x0,
          _0x5a014a["width"] * _0x255fac,
          _0x5a014a["height"],
          -_0x44af44,
          -_0x44af44,
          0x2 * _0x44af44 * _0x255fac,
          0x2 * _0x44af44,
        );
      }
      _0x5cf09b["restore"]();
      break;
    case ability_clawSlash:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("img/ability_claw.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = this["rad"] - 2.5),
          _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0,
            0x0,
            _0x5a014a["width"] * _0x255fac,
            _0x5a014a["height"],
            -_0x44af44,
            -_0x44af44,
            0x2 * _0x44af44 * _0x255fac,
            0x2 * _0x44af44,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_blackDragonTailSlap:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#5B7EC7");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("skins/blackdragon/1/tail.png"))) {
        _0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8);
        _0x44af44 = 0.65 * this["rad"];
        _0x5cf09b["rotate"](this["angle"]);
        var _0x153930 = this["rad"],
          _0x3a1e28 = 0x2 * _0x44af44,
          _0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac;
        _0x5cf09b["drawImage"](
          _0x5a014a,
          0x0 + -0.5 * _0x3a1e28,
          _0x153930 + -1.25 * _0xdc8eb2,
          _0x3a1e28,
          _0xdc8eb2,
        );
      }
      _0x5cf09b["restore"]();
      break;
    case ability_whaleTailHit:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#5B7EC7");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/ability_whaleTailHit.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.85 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_bearSlash:
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["save"]();
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x44af44 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x255fac);
      _0x5cf09b["globalAlpha"] = 0.6 * _0x5cf09b["globalAlpha"] * _0x44af44;
      _0x5cf09b["rotate"](this["angle"]);
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      0x0 == this["specType2"]
        ? _0x2da197(0x0, 0x0, this["rad"], "#96661C")
        : _0x2da197(0x0, 0x0, this["rad"], "#e0dfde");
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if (
        (_0x5a014a = _0x16cb24(
          _0x44af44 + "/ability_bearSlash" + this["specType2"] + ".png",
        ))
      )
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = _0xa9d555(
            (_0x2d5a16 - this["spawnTime"]) / 0x12c,
            0x0,
            0x1,
          )),
          (_0x153930 = -(-0.5 + _0x44af44) * _0x52a3b5(0x5a)),
          _0x5cf09b["rotate"](
            this["angle"] + _0x153930 * (0x0 == this["specType"] ? 0x1 : -0x1),
          ),
          (_0x44af44 = 0x1 * -this["rad"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.8 * _0xdc8eb2 + _0x44af44,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_gobiBear:
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["save"]();
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x44af44 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x255fac);
      _0x5cf09b["globalAlpha"] = 0.6 * _0x5cf09b["globalAlpha"] * _0x44af44;
      _0x5cf09b["rotate"](this["angle"]);
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      0x0 == this["specType2"]
        ? _0x2da197(0x0, 0x0, this["rad"], "#96661C")
        : _0x2da197(0x0, 0x0, this["rad"], "#e0dfde");
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      if (
        (_0x5a014a = _0x16cb24(
          "skins/desert/gobibear/claw" + this["specType2"] + ".png",
        ))
      )
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = _0xa9d555(
            (_0x2d5a16 - this["spawnTime"]) / 0x12c,
            0x0,
            0x1,
          )),
          (_0x153930 = -(-0.5 + _0x44af44) * _0x52a3b5(0x5a)),
          _0x5cf09b["rotate"](
            this["angle"] + _0x153930 * (0x0 == this["specType"] ? 0x1 : -0x1),
          ),
          (_0x44af44 = 0x1 * -this["rad"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.8 * _0xdc8eb2 + _0x44af44,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_fart:
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0xdc8eb2 = _0x1e0ff5(_0x255fac, 0x1, 0.1, 0x1);
      _0x5cf09b["save"]();
      _0x5cf09b["globalAlpha"] = 0.1 - _0xdc8eb2;
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x44af44 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x255fac);
      _0x5cf09b["fillStyle"] = "white";
      _0x5a014a = 0.7 * this["rad"];
      _0x5cf09b["globalAlpha"] = 0.3 - _0xdc8eb2;
      _0x255fac = 0.5 * -_0x5a014a + 0xa * this["rPer"];
      _0x153930 = Math["max"](0x0, 0.65 * _0x5a014a + _0x44af44) + 0x2;
      _0x2da197(0.6 * -_0x5a014a, _0x255fac, _0x153930, "#654321");
      _0x255fac = 0.5 * -_0x5a014a - 0xa * this["rPer"];
      _0x153930 = Math["max"](0x0, 0.73 * _0x5a014a - _0x44af44);
      _0x2da197(0.5 * _0x5a014a, _0x255fac, _0x153930, "#654321");
      _0x153930 = Math["max"](0x0, 0.78 * _0x5a014a + _0x44af44);
      _0x2da197(0.6 * _0x5a014a, 0.5 * _0x5a014a, _0x153930, "#654321");
      _0x255fac = 0.5 * _0x5a014a + 0xa * this["rPer"];
      _0x153930 = Math["max"](0x0, 0.6 * _0x5a014a + this["rPer"] - _0x44af44);
      _0x2da197(0.5 * -_0x5a014a, _0x255fac, _0x153930, "#654321");
      _0x5cf09b["restore"]();
      break;
    case ability_antGrab:
      _0x5cf09b["globalAlpha"] = 0.5;
      _0x2da197(0x0, 0x0, this["rad"], "red");
      break;
    case ability_eagleAttack:
      break;
    case ability_bison:
      break;
    case ability_scorpion:
      break;
    case ability_armadillo:
    case ability_woodpecker:
    case ability_peacock:
    case ability_cassowary:
    case ability_falconAttack:
    case ability_honeyBee:
    case ability_phoenix:
    case ability_pterodactyl:
    case ability_vulture:
    case ability_komodoDragon:
      break;
    case ability_flytrap:
      0x2 == this["specType"] &&
        (_0x5a014a = _0x16cb24("img/desert/flytrap/mouth/closed.png")) &&
        ((_0x44af44 = this["rad"]),
        _0x5cf09b["save"](),
        (_0x5cf09b["globalAlpha"] = 0.9),
        _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(-0x5a)),
        _0x5cf09b["drawImage"](
          _0x5a014a,
          -_0x44af44,
          -_0x44af44,
          0x2 * _0x44af44,
          0x2 * _0x44af44,
        ),
        _0x5cf09b["restore"]());
      break;
    case ability_targetCircle:
      this["doesDrawEffectScale"] = this["drawEffectScale_Slow"] = !0x0;
      _0x5cf09b["globalAlpha"] = 0.2;
      _0x2da197(0x0, 0x0, 0.85 * this["rad"], "white");
      if (
        (_0x5a014a = _0x16cb24(
          "img/target" + (0x3 == this["specType"] ? "_e" : "") + ".png",
        ))
      )
        ((_0x44af44 = this["rad"]),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.5),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["save"]();
      this["is1v1Target"] &&
        null != this["timerTxt"] &&
        ((_0x5cf09b["globalAlpha"] = 0x1),
        (this["timerTxt"]["x"] = 0x0),
        (this["timerTxt"]["y"] = 0x0),
        this["timerTxt"]["draw"]());
      _0x5cf09b["restore"]();
      break;
    case ability_owlAttack:
      _0x5cf09b["globalAlpha"] = 0.5;
      break;
    case ability_crabSmash:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#B32E10");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if (
        (_0x5a014a = _0x16cb24(
          _0x44af44 + "/ability_crabSmash" + this["specType"] + ".png",
        ))
      )
        ((_0x44af44 = _0xa9d555(
          (_0x2d5a16 - this["spawnTime"]) / 0xc8,
          0x0,
          0x1,
        )),
          (_0x255fac = 0x1 == this["specType"] ? -0x1 : 0x1),
          _0x52a3b5(-0x5a * _0x255fac),
          (_0x153930 =
            _0x255fac * (0.3 + _0x44af44) + _0x52a3b5(-0x1e * _0x255fac)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"] + _0x153930),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 1.4 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44),
          (_0x44af44 = 0.75),
          (_0x255fac = 0.95),
          0x1 == this["specType"] && ((_0x44af44 = 0.25), (_0x255fac = 0.95)),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + _0x3a1e28 * -_0x44af44,
            _0x153930 + _0xdc8eb2 * -_0x255fac,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_elephantTrunkSmack:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#E4E7C8");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if (
        (_0x5a014a = _0x16cb24(_0x44af44 + "/ability_elephantTrunkSmack.png"))
      )
        ((_0x44af44 = _0xa9d555(
          (_0x2d5a16 - this["spawnTime"]) / 0x12c,
          0x0,
          0x1,
        )),
          (_0x153930 = -(-0.5 + _0x44af44) * _0x52a3b5(0x5a)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"] + _0x153930),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 1.4 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.75 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_backLegKick:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#755A2A");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/ability_backkick.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_crocWaterGrab:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.25 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#44d31f");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("img/ability_crocBite.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ),
          _0x5cf09b["rotate"](Math["PI"]),
          (_0x153930 = 0.5 * this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_boaSuffocate:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.25 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#44d31f");
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/ability_boaBite.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ),
          _0x5cf09b["rotate"](Math["PI"]),
          (_0x153930 = 0.5 * this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_tigerJump:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#755A2A");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "skins";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie");
      if (
        (_0x5a014a = _0x16cb24(
          _0x44af44 + "/tiger/" + this["specType2"] + "/ability_tigerJump.png",
        ))
      )
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0x64)),
          (_0x44af44 = 1.1 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0x1 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_pounce:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#44d31f");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      var _0x5a014a = _0x16cb24("img/ability_pounce2.png"),
        _0x2f5e5d = _0x16cb24("img/ability_pounce1.png");
      _0x5a014a &&
        _0x2f5e5d &&
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
        (_0x44af44 = 0.4 * this["rad"]),
        _0x5cf09b["rotate"](this["angle"]),
        (_0x153930 = this["rad"]),
        (_0x3a1e28 = 2.5 * _0x44af44),
        (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
        _0x5cf09b["drawImage"](
          _0x5a014a,
          0x0 + -0.5 * _0x3a1e28,
          _0x153930 + -0.95 * _0xdc8eb2,
          _0x3a1e28,
          _0xdc8eb2,
        ),
        (_0x44af44 = 0.6 * this["rad"]),
        (_0x153930 = 0.5 * this["rad"]),
        (_0x3a1e28 = 2.5 * _0x44af44),
        (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
        _0x5cf09b["drawImage"](
          _0x2f5e5d,
          0x0 + -0.5 * _0x3a1e28,
          _0x153930 + -0.95 * _0xdc8eb2,
          _0x3a1e28,
          _0xdc8eb2,
        ));
      _0x5cf09b["restore"]();
      break;
    case ability_tigerSlash:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#E4E7C8");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if (
        (_0x5a014a = _0x16cb24(
          "skins/tiger/" +
            this["specType2"] +
            "/ability_tigerSlash" +
            this["specType"] +
            ".png",
        ))
      )
        ((_0x44af44 = _0xa9d555(
          (_0x2d5a16 - this["spawnTime"]) / 0x12c,
          0x0,
          0x1,
        )),
          (_0x153930 =
            (0x1 == this["specType"] ? 0x1 : -0x1) *
            (-0.6 + _0x44af44) *
            _0x52a3b5(0x5a)),
          (_0x44af44 = 1.2 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"] + _0x153930),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 1.4 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.2 * _0x3a1e28,
            _0x153930 + -0.5 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_zebraKick:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#755A2A");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/ability_zebraKick.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x3 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0x1 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_giraffeStomp:
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["save"]();
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x44af44 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x255fac);
      _0x255fac = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.6 * _0x5cf09b["globalAlpha"] * _0x44af44;
      _0x5cf09b["rotate"](this["angle"]);
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(
        0.3 * this["rad"],
        0x0,
        this["rad"] * (0.9 + 0.12 * _0x44af44),
        "#E4E7C8",
      );
      _0x2da197(
        0.3 * -this["rad"],
        0x0,
        this["rad"] * (1.05 + 0.09 * _0x44af44),
        "#E4E7C8",
      );
      _0x5cf09b["globalAlpha"] = _0x255fac;
      _0x5cf09b["restore"]();
      _0x5cf09b["save"]();
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/ability_giraffeStompLeg.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = this["angle"]),
          _0x5cf09b["rotate"](_0x44af44),
          (_0x44af44 = 0x1 * -this["rad"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.8 * _0xdc8eb2 + _0x44af44,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_sharkBite:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("img/ability_sharkBite.png")))
        ((_0x255fac = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x44af44 = 0.6 * this["rad"]),
          _0x5cf09b["rotate"](this["angle"]),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.95 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ),
          _0x5cf09b["rotate"](Math["PI"]),
          (_0x153930 = 0.5 * this["rad"]),
          (_0x3a1e28 = 2.5 * _0x44af44),
          (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -1.35 * _0xdc8eb2,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x44af44 = "img";
      _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
      if ((_0x5a014a = _0x16cb24(_0x44af44 + "/shark-head.png")))
        ((_0xdc8eb2 = Math["min"](0x1, (_0x2d5a16 - this["spawnTime"]) / 0xc8)),
          (_0x5cf09b["globalAlpha"] = 0.9),
          (_0x44af44 = 1.75 * -this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0xb4)),
          (_0x153930 = this["rad"]),
          (_0x3a1e28 = 0x2 * _0x44af44),
          (_0xdc8eb2 *= 0x2 * _0x44af44),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            0x0 + -0.5 * _0x3a1e28,
            _0x153930 + -0.5 * _0xdc8eb2 + _0x44af44,
            _0x3a1e28,
            _0xdc8eb2,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_waterSplash:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.5 * _0x5a014a;
      _0x44af44 = this["rad"];
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x3a1e28 = 2.2;
      _0x153930 =
        6.5 * Math["cos"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac);
      _0x255fac =
        6.5 * Math["sin"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac);
      _0x5cf09b["globalAlpha"] = 0.3 * _0x5a014a;
      _0x2da197(0x0, 0x0, _0x44af44, "#2CAAC4");
      _0x5cf09b["globalAlpha"] = 0.5 * _0x5a014a;
      _0x2da197(
        0x0 + _0x153930 / 4.5 + this["rPer"],
        0x1 + _0x255fac / 1.5,
        Math["max"](0x0, _0x44af44 - 0xe),
        "#29A0BA",
      );
      _0x2da197(
        0x0 + _0x153930 / 1.5 - 0x2 * this["rPer"],
        _0x255fac,
        Math["max"](0x0, _0x44af44 - 38.5 + _0x255fac / 0x5),
        "#2B8CAA",
      );
      _0x2da197(
        0x0 + _0x153930 / 1.5 - 0x2 * this["rPer"],
        _0x255fac,
        Math["max"](0x0, _0x44af44 - 54.5 + _0x255fac / 0xb),
        "#28829E",
      );
      _0x5cf09b["restore"]();
      break;
    case ability_pelican:
      if (0x0 == this["specType"] || 0x2 == this["specType"]) {
        _0x5cf09b["save"]();
        _0x5cf09b["globalAlpha"] = 0.3;
        if ((_0x5a014a = _0x16cb24("skins/pelican/ability_pelican.png")))
          ((_0x44af44 = 1.5 * -this["rad"]),
            _0x5cf09b["rotate"](this["angle"]),
            (_0x153930 = this["rad"]),
            (_0xdc8eb2 = _0x3a1e28 = _0x44af44),
            _0x5cf09b["drawImage"](
              _0x5a014a,
              0x0 + -0.5 * _0x3a1e28,
              _0x153930 + -0.5 * _0xdc8eb2 + _0x44af44,
              _0x3a1e28,
              _0xdc8eb2,
            ));
        _0x5cf09b["restore"]();
      }
      break;
    case ability_trexShake:
      if (0x0 == this["specType"]) {
        _0x5cf09b["save"]();
        _0x5a014a = _0x5cf09b["globalAlpha"];
        _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
        _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
        if ((_0x5a014a = _0x16cb24("img/ability_trexBite.png")))
          ((_0x255fac = Math["min"](
            0x1,
            (_0x2d5a16 - this["spawnTime"]) / 0xc8,
          )),
            (_0x44af44 = 0.6 * this["rad"]),
            _0x5cf09b["rotate"](this["angle"]),
            (_0x153930 = this["rad"]),
            (_0x3a1e28 = 2.5 * _0x44af44),
            (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
            _0x5cf09b["drawImage"](
              _0x5a014a,
              0x0 + -0.5 * _0x3a1e28,
              _0x153930 + -0.95 * _0xdc8eb2,
              _0x3a1e28,
              _0xdc8eb2,
            ),
            _0x5cf09b["rotate"](Math["PI"]),
            (_0x153930 = 0.5 * this["rad"]),
            (_0x3a1e28 = 2.5 * _0x44af44),
            (_0xdc8eb2 = 2.5 * _0x44af44 * _0x255fac),
            _0x5cf09b["drawImage"](
              _0x5a014a,
              0x0 + -0.5 * _0x3a1e28,
              _0x153930 + -0.95 * _0xdc8eb2,
              _0x3a1e28,
              _0xdc8eb2,
            ));
        _0x44af44 = "img";
        _0x266c3f["isHalloween"] && (_0x44af44 = "skins/zombie/ability_skins");
        if ((_0x5a014a = _0x16cb24(_0x44af44 + "/trex-head.png")))
          ((_0x255fac = Math["min"](
            0x1,
            (_0x2d5a16 - this["spawnTime"]) / 0xc8,
          )),
            (_0x44af44 = 1.5 * -this["rad"]),
            _0x5cf09b["rotate"](_0x52a3b5(0xb4)),
            (_0x153930 = this["rad"]),
            (_0x3a1e28 = 0x2 * _0x44af44),
            (_0xdc8eb2 = 0x2 * _0x44af44 * _0x255fac),
            _0x5cf09b["drawImage"](
              _0x5a014a,
              0x0 + -0.5 * _0x3a1e28,
              _0x153930 + -0.5 * _0xdc8eb2 + _0x44af44,
              _0x3a1e28,
              _0xdc8eb2,
            ));
        _0x5cf09b["restore"]();
      }
      break;
    case ability_fennecFox:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#6D7471");
      _0x5cf09b["restore"]();
      break;
    case ability_wolfHowl:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#6D7471");
      _0x5cf09b["restore"]();
      break;
    case ability_cobraVenomSpit:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#6D7471");
      _0x5cf09b["restore"]();
      break;
    case ability_spiderWeb:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#f2f2f2");
      _0x5cf09b["restore"]();
      break;
    case ability_orcaWave:
      _0x5cf09b["save"]();
      _0x5cf09b["rotate"](this["angle"] + _0x52a3b5(0xb4));
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.8 * _0x5a014a;
      if ((_0x5a014a = _0x16cb24("img/wave.png")))
        ((_0x44af44 = this["rad"]),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ));
      _0x5cf09b["restore"]();
      break;
    case ability_lionRoar:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.2 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#746B3E");
      _0x5cf09b["restore"]();
      break;
    case ability_stingRayShock:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.5 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#62C5FF");
      _0x5cf09b["globalAlpha"] = 0x1 * _0x5a014a;
      _0x5cf09b["strokeStyle"] = "#62C5FF";
      _0x5cf09b["beginPath"]();
      _0x44af44 = -0.7 * this["rad"];
      _0x5cf09b["moveTo"](_0x44af44, -0x5);
      _0x5cf09b["lineTo"](_0x44af44 - 0x4, 0x5);
      _0x5cf09b["lineTo"](_0x44af44 + 0x4, 0x2);
      _0x5cf09b["lineTo"](_0x44af44 + 0x2, 0xf);
      _0x5cf09b["lineWidth"] = 0x3;
      _0x5cf09b["stroke"]();
      _0x5cf09b["restore"]();
      break;
    case ability_seamonsterSpec:
      if (_0x525408)
        (_0x5a014a = _0x16cb24("img/whirlpool2.png"))
          ? ((_0x44af44 = this["rad"]),
            _0x5cf09b["save"](),
            (_0x5cf09b["globalAlpha"] = 0.5),
            _0x5cf09b["drawImage"](
              _0x5a014a,
              -_0x44af44,
              -_0x44af44,
              0x2 * _0x44af44,
              0x2 * _0x44af44,
            ),
            _0x5cf09b["restore"]())
          : _0x2da197(0x0, 0x0, this["rad"], "#2D93B0");
      else if (
        (_0x5cf09b["save"](),
        (_0x44af44 = Math["max"](0x0, this["rad"] - 0x1e)),
        (_0x5a014a = _0x5cf09b["globalAlpha"]),
        (_0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        (_0x3a1e28 = 2.2),
        (_0x153930 =
          10.5 * Math["cos"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac)),
        (_0x255fac =
          6.5 * Math["sin"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac)),
        (_0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a),
        _0x2da197(
          0x0 + _0x153930 + 0xf - this["rPer"],
          0x0 + _0x255fac + 0x14 - this["rPer"],
          Math["max"](0x0, _0x44af44 - 0x6),
          "white",
        ),
        (_0x5cf09b["globalAlpha"] = 0.1 * _0x5a014a),
        _0x2da197(
          0x0 + _0x153930 + 0xf - this["rPer"],
          0x0 + _0x255fac / 0x2 - this["rPer"],
          Math["max"](0x0, _0x44af44 - 0x6),
          "#2D93B0",
        ),
        (_0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a),
        _0x2da197(
          0x0 + _0x153930 / 1.5 - 0x2 * this["rPer"],
          _0x255fac,
          Math["max"](0x0, _0x44af44 - 54.5 + _0x255fac / 0xb),
          "#28829E",
        ),
        _0x5cf09b["restore"](),
        _0x5cf09b["save"](),
        (_0x5a014a = _0x5cf09b["globalAlpha"]),
        (_0x44af44 = Math["max"](0x0, this["rad"] - 0x1e)),
        (_0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        (_0x3a1e28 = 3.2),
        (_0x153930 =
          0x32 * Math["cos"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac)),
        (_0x255fac =
          0x32 * Math["sin"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac)),
        (_0x5cf09b["globalAlpha"] = 0.05 * _0x5a014a),
        _0x2da197(0x0, 0x0, _0x44af44, "#2CAAC4"),
        (_0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a),
        _0x2da197(
          0x0 + _0x153930 / 0x2 - this["rPer"],
          0x0 + _0x255fac / 0x2 - this["rPer"],
          Math["max"](0x0, 0.95 * _0x44af44),
          "#2D93B0",
        ),
        (_0x5cf09b["globalAlpha"] = 0.25 * _0x5a014a),
        _0x2da197(
          0x0 + _0x153930 / 4.5 + this["rPer"],
          0x1 + _0x255fac / 1.5,
          Math["max"](0x0, 0.85 * _0x44af44),
          "#28829E",
        ),
        _0x5cf09b["restore"](),
        (_0x5a014a = _0x16cb24("img/whirlpool2.png")))
      )
        ((_0x44af44 = this["rad"] - 0x1e),
          (_0x255fac = 0x3e8 / (0x5 / 0x3c)),
          (_0x255fac =
            ((_0x2d5a16 - this["spawnTime"]) % _0x255fac) / _0x255fac),
          (_0x3a1e28 = 0x2 * _0x255fac * Math["PI"]),
          (_0x255fac = 0x3e8 / (0x8 / 0x3c)),
          (_0x255fac =
            ((_0x2d5a16 - this["spawnTime"]) % _0x255fac) / _0x255fac),
          (rotation2 = 0x2 * _0x255fac * Math["PI"]),
          _0x5cf09b["save"](),
          _0x5cf09b["rotate"](_0x3a1e28),
          (_0x5cf09b["globalAlpha"] = 0.1),
          (_0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
          (_0x153930 =
            6.5 * Math["cos"](((0x2 * Math["PI"]) / 2.2) * _0x255fac)),
          (_0x5cf09b["globalAlpha"] = 0.2),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 + 0x1e / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.1),
          _0x5cf09b["rotate"](0.8 * rotation2),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.2),
          _0x5cf09b["rotate"](rotation2),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 - 0x14 / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.2),
          _0x5cf09b["rotate"](rotation2),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.2),
          _0x5cf09b["rotate"](_0x3a1e28),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"](),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0.2),
          _0x5cf09b["rotate"](_0x3a1e28),
          _0x5cf09b["drawImage"](
            _0x5a014a,
            -_0x44af44 - _0x153930 / 2.2,
            -_0x44af44,
            0x2 * _0x44af44,
            0x2 * _0x44af44,
          ),
          _0x5cf09b["restore"]());
      break;
    case ability_krakenSpec:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.5 * _0x5a014a;
      _0x44af44 = Math["max"](0x0, this["rad"] - 0x1e);
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x3a1e28 = 2.2;
      _0x153930 =
        6.5 * Math["cos"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac);
      _0x255fac =
        6.5 * Math["sin"](((0x2 * Math["PI"]) / _0x3a1e28) * _0x255fac);
      _0x5cf09b["globalAlpha"] = 0.4 * _0x5a014a;
      _0x2da197(0x0, 0x0, _0x44af44, "#2CAAC4");
      _0x5cf09b["globalAlpha"] = 0.7 * _0x5a014a;
      _0x525408 ||
        _0x2da197(
          0x0 + _0x153930 / 0x2 - this["rPer"],
          0x0 + _0x255fac / 0x2 - this["rPer"],
          Math["max"](0x0, _0x44af44 - 0x6),
          "#2D93B0",
        );
      _0x2da197(
        0x0 + _0x153930 / 4.5 + this["rPer"],
        0x1 + _0x255fac / 1.5,
        Math["max"](0x0, _0x44af44 - 0xe),
        "#29A0BA",
      );
      _0x2da197(
        0x0 + _0x153930 / 1.5 - 0x2 * this["rPer"],
        _0x255fac,
        Math["max"](0x0, _0x44af44 - 38.5 + _0x255fac / 0x5),
        "#2B8CAA",
      );
      _0x2da197(
        0x0 + _0x153930 / 1.5 - 0x2 * this["rPer"],
        _0x255fac,
        Math["max"](0x0, _0x44af44 - 54.5 + _0x255fac / 0xb),
        "#28829E",
      );
      _0x5cf09b["restore"]();
      break;
    case ability_squidInk:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
      _0x255fac = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x44af44 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x255fac);
      _0x5cf09b["globalAlpha"] = 0.7 * _0x5a014a;
      _0x5cf09b["fillStyle"] = "black";
      _0x5cf09b["beginPath"]();
      _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
      _0x5cf09b["fill"]();
      _0x525408 ||
        ((_0x5cf09b["fillStyle"] = "black"),
        (_0x5cf09b["globalAlpha"] = 0.5 * _0x5a014a),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0x0,
          0x0,
          Math["max"](0x0, this["rad"] - 0x4 + _0x44af44),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.45 * this["rad"],
          0.45 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x44af44),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.5 * this["rad"],
          0.5 * this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.4 * this["rad"] + _0x44af44),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.55 * -this["rad"] * 0.707,
          0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
          Math["max"](0x0, 0.5 * this["rad"] + _0x44af44),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          0.75 * -this["rad"],
          0.35 * -this["rad"] + 0xf * this["rPer"],
          Math["max"](0x0, 0.3 * this["rad"] + _0x44af44),
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] + 0xa * this["rPer"],
          0x32 * this["rPer"],
          0x8,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["beginPath"](),
        _0x5cf09b["arc"](
          this["rad"] - 0x14 * this["rPer"],
          0x32 * this["rPer"],
          0xa,
          0x0,
          0x2 * Math["PI"],
        ),
        _0x5cf09b["fill"](),
        _0x5cf09b["beginPath"]());
      _0x5cf09b["restore"]();
      break;
    case ability_makeHidingHole:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.25 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#9F8641");
      _0x5cf09b["restore"]();
      break;
    case ability_foxhidingHoleKickout:
      _0x5cf09b["save"]();
      _0x5a014a = _0x5cf09b["globalAlpha"];
      _0x5cf09b["globalAlpha"] = 0.25 * _0x5a014a;
      _0x2da197(0x0, 0x0, this["rad"], "#785228");
      _0x5cf09b["restore"]();
      break;
    default:
      (_0x5cf09b["save"](),
        (_0x5a014a = _0x5cf09b["globalAlpha"]),
        (_0x5cf09b["globalAlpha"] = 0.15 * _0x5a014a),
        _0x2da197(0x0, 0x0, this["rad"], "black"),
        _0x5cf09b["restore"]());
  }
};
_0x9928bf["prototype"]["setObjTypes"] = function (_0x53b9d8, _0x2df968) {
  this["oType"] = _0x53b9d8;
  this["abilityType"] = _0x2df968;
};
_0x9928bf["prototype"]["readCustomData_onNewlyVisible"] = function (_0x3cd5ce) {
  _0x9928bf["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x3cd5ce,
  );
  this["specType"] = _0x3cd5ce["readUInt8"]();
  this["specType2"] = _0x3cd5ce["readUInt8"]();
  if (
    this["abilityType"] == ability_yetiTransform ||
    this["abilityType"] == ability_wolfHowl ||
    this["abilityType"] == ability_orcaWave ||
    this["abilityType"] == ability_lionRoar ||
    this["abilityType"] == ability_foxhidingHoleKickout
  )
    this["rad"] = this["oRad"] = 0x0;
};
_0x9928bf["prototype"]["readCustomData_onUpdate"] = function (_0x5aa1c2) {
  _0x9928bf["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x5aa1c2,
  );
  this["specType"] = _0x5aa1c2["readUInt8"]();
  this["specType2"] = _0x5aa1c2["readUInt8"]();
  if ((this["is1v1Target"] = 0x1 == _0x5aa1c2["readUInt8"]()))
    ((this["timer"] = _0x5aa1c2["readUInt16"]() / 0x64),
      0xf > this["timer"] && this["updateTimer"]());
  this["abilityType"] == ability_flytrap &&
    (this["doesDrawEffectScale"] = this["drawEffectScale_Slow"] = !0x0);
};
_0x9928bf["prototype"]["updateTimer"] = function () {
  this["timer"] = Math["round"](this["timer"]);
  this["setTimer"](this["timer"]);
};
_0x9928bf["prototype"]["timerTxt"] = null;
_0x9928bf["prototype"]["setTimer"] = function (_0x29bb7f) {
  _0x29bb7f = "" + _0x29bb7f;
  null == this["timerTxt"]
    ? ((this["timerTxt"] = new _0x75b278(0x14, "#FFFFFF")),
      (this["timerTxt"]["strokeW"] = 0x2),
      (this["timerTxt"]["multiLine"] = !0x0),
      (this["timerTxt"]["renderScale"] = 0x5))
    : this["timerTxt"]["setFontSize"](0x14);
  this["timerTxt"]["setText"](_0x29bb7f);
};
function _0x9928bf() {
  _0x9928bf["superClass"]["call"](this, o_abilityGObj);
}
window["AbilityObj"] = _0x9928bf;
_0x30ffd8["setCustomClassForGameObjType"](_0x9928bf, o_abilityGObj);
_0x4c36e0 = _0x3c502a;
_0x589c0f = _0x9928bf;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x3c502a["prototype"]["customDraw"] = function (_0x38b0cd) {
  _0x5cf09b["save"]();
  _0x38b0cd = _0x5cf09b["globalAlpha"];
  _0x5cf09b["globalAlpha"] = 0.05 * _0x38b0cd;
  _0x2da197(0x0, 0x0, this["rad"], "#E4E7C8");
  _0x5cf09b["globalAlpha"] = 0x1 * _0x38b0cd;
  _0x38b0cd = "img";
  _0x266c3f["isHalloween"] && (_0x38b0cd = "skins/zombie/ability_skins");
  if ((_0x38b0cd = _0x16cb24(_0x38b0cd + "/ability_elephantTrunkSmack.png"))) {
    var _0x331b08 =
        -(-0.5 + _0xa9d555((_0x2d5a16 - this["spawnTime"]) / 0x12c, 0x0, 0x1)) *
        _0x52a3b5(0x5a),
      _0xff8a94 = 0.6 * this["rad"];
    _0x5cf09b["rotate"](this["angle"] + _0x331b08);
    _0x331b08 = 1.4 * _0xff8a94;
    _0xff8a94 *= 0x2;
    _0x5cf09b["drawImage"](
      _0x38b0cd,
      0x0 + -0.75 * _0x331b08,
      this["rad"] + -0.95 * _0xff8a94,
      _0x331b08,
      _0xff8a94,
    );
  }
  _0x5cf09b["restore"]();
};
_0x3c502a["prototype"]["readCustomData_onNewlyVisible"] = function (_0x5d1692) {
  _0x3c502a["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x5d1692,
  );
};
_0x3c502a["prototype"]["readCustomData_onUpdate"] = function (_0x43db3f) {
  _0x3c502a["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x43db3f,
  );
};
function _0x3c502a() {
  _0x3c502a["superClass"]["call"](this);
}
window["AbilityObjElephant"] = _0x3c502a;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x3c502a,
  o_abilityGObj,
  ability_elephantTrunkSmack,
);
_0x4c36e0 = _0x26202f;
_0x589c0f = _0x297890;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x26202f["prototype"]["animalType"] = a_mouse;
_0x26202f["prototype"]["animalSpecies"] = 0x0;
_0x26202f["prototype"]["animalSubSpecies"] = 0x0;
_0x26202f["prototype"]["nickName"] = "";
_0x26202f["prototype"]["skinImgName"] = null;
_0x26202f["prototype"]["skinNotLoadedColor"] = "#75ce67";
_0x26202f["prototype"]["flag_lowWat"] = !0x1;
_0x26202f["prototype"]["flag_tailBitten"] = !0x1;
_0x26202f["prototype"]["flag_underWater"] = !0x1;
_0x26202f["prototype"]["flag_eff_stunned"] = !0x1;
_0x26202f["prototype"]["flag_eff_frozen"] = !0x1;
_0x26202f["prototype"]["flag_usingAbility"] = !0x1;
_0x26202f["prototype"]["flag_eff_invincible"] = !0x1;
_0x26202f["prototype"]["flag_eff_healing"] =
  _0x26202f["prototype"]["flag_eff_poison"] =
  _0x26202f["prototype"]["flag_eff_bleeding"] =
    !0x1;
_0x26202f["prototype"]["flag_eff_hot"] = !0x1;
_0x26202f["prototype"]["flag_eff_aloeveraHealing"] = !0x1;
_0x26202f["prototype"]["flag_iceSliding"] = !0x1;
_0x26202f["prototype"]["underwaterA"] = 0x0;
_0x26202f["prototype"]["nickNameA"] = 0x0;
_0x26202f["prototype"]["bleedingA"] = 0x0;
_0x26202f["prototype"]["stunA"] = 0x0;
_0x26202f["prototype"]["frozenEffA"] =
  _0x26202f["prototype"]["onFireEffA"] =
  _0x26202f["prototype"]["effA_healing"] =
  _0x26202f["prototype"]["effA_hot"] =
    0x0;
_0x26202f["prototype"]["effA_aloeveraHealing"] =
  _0x26202f["prototype"]["effA_poison"] =
  _0x26202f["prototype"]["effA_bleeding"] =
  _0x26202f["prototype"]["effA_stunk"] =
    0x0;
_0x26202f["prototype"]["effA_constricted"] =
  _0x26202f["prototype"]["effA_slimed"] =
  _0x26202f["prototype"]["effA_webStuck"] =
    0x0;
_0x26202f["prototype"]["nameA"] = 0x0;
_0x26202f["prototype"]["loadedSkinImg"] = null;
_0x26202f["prototype"]["outlineW"] = null;
_0x26202f["prototype"]["teamID"] = 0x0;
_0x26202f["prototype"]["wins1v1"] = 0x0;
_0x26202f["prototype"]["birdNoAnimationFlyWingAngle"] = -0.2;
_0x26202f["prototype"]["getNameSize"] = function () {
  return 0xa;
};
_0x26202f["prototype"]["setNick"] = function (_0x2b69cf) {
  this["nickName"] = _0x2b69cf;
  null == this["nickTXT"]
    ? ((this["nickTXT"] = new _0x75b278(this["getNameSize"](), "white")),
      (this["nickTXT"]["strokeW"] = 1.5),
      (this["nickTXT"]["multiLine"] = !0x0),
      (this["nickTXT"]["renderScale"] = 0x5))
    : this["nickTXT"]["setFontSize"](this["getNameSize"]());
  this["nickTXT"]["setText"](this["nickName"]);
};
_0x26202f["prototype"]["getOutlineColor"] = function () {
  var _0x2e4820 = _0x521331[joystickDirArrowAngle];
  if (this["alwaysPlainOutline"]) return col_outline_land;
  if (
    _0x5b6c49 != _0x53a299 ||
    (_0x2e4820 &&
      _0x2e4820["teamID"] != this["teamID"] &&
      0x0 != this["teamID"])
  ) {
    if (this["isEdibleOutlined"]()) return col_edibleOutline;
    if (
      0x0 < _0x5d65cd[this["animalType"] - 0x1] &&
      this["id"] != joystickDirArrowAngle
    )
      return col_dangerOutline;
  }
  _0x2e4820 = this["curBiome"];
  if (this["flag_inWater"]) _0x2e4820 = _0x355260;
  else if (this["flag_inLava"]) return "#c64a00";
  return null == _0x171235 || this["id"] != _0x171235["id"] || _0x23de42
    ? _0xf59bda(_0x2e4820)
    : "cyan";
};
_0x26202f["prototype"]["drawEyeAtPos"] = function (_0x4dec82, _0x4d5121) {
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](_0x4dec82, _0x4d5121, 4.5, 0x0, 0x2 * Math["PI"]);
  _0x5cf09b["fillStyle"] = "black";
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["fillStyle"] = "white";
  _0x5cf09b["arc"](
    _0x4dec82 - 0x2,
    _0x4d5121 - 0x1,
    0.99,
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
};
_0x26202f["prototype"]["animalInfo"] = function () {
  var _0x206c32 = {};
  switch (this["animalType"]) {
    case a_snail:
      _0x206c32["aniName"] = "Snail";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "You're a super slow snail!";
      _0x206c32["aniCol"] = "#fcc02b";
      _0x206c32["skinName"] = "snail";
      break;
    case a_mouse:
      _0x206c32["aniName"] = "Mouse";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "";
      _0x206c32["aniCol"] = "#9BA9B9";
      _0x206c32["skinName"] = "mouse";
      break;
    case a_rabbit:
      _0x206c32["aniName"] = "Rabbit";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20RABBIT!\x20\x0aPress\x20W\x20to\x20burrow\x20a\x20hole\x20to\x20hide\x20in!";
      _0x206c32["aniCol"] = "#AA937E";
      _0x206c32["skinName"] = "rabbit";
      break;
    case a_pig:
      _0x206c32["aniName"] = "Pig";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20PIG!\x0a\x20Pigs\x20move\x20FAST\x20through\x20MUD!\x20(Can\x20use\x20\x27stink\x27\x20on\x20mud/\x20hiding\x20holes!)";
      _0x206c32["aniCol"] = "#DD6BD4";
      _0x206c32["skinName"] = "pig";
      break;
    case a_fox:
      _0x206c32["aniName"] = "Fox";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to FOX! ,\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
      _0x206c32["aniCol"] = "#FF9D43";
      _0x206c32["skinName"] = "fox";
      break;
    case a_deer:
      _0x206c32["aniName"] = "Deer";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20DEER!\x20\x0aPress\x20W\x20to\x20dig\x20up\x20food!\x20\x0aDig\x20in\x20mud\x20for\x20better\x20food!\x0a\x20Hint:Check\x20water\x20areas\x20for\x20new\x20food\x20sources!";
      _0x206c32["aniCol"] = "#C4773E";
      _0x206c32["skinName"] = "deer";
      break;
    case a_mole:
      _0x206c32["aniName"] = "Mole";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20MOLE!\x0a\x20Hold\x20W\x20to\x20dig\x20underground!\x0aGo\x20under\x20anything,\x20do\x20surprise\x20attacks!";
      _0x206c32["aniCol"] = "#4C4A45";
      _0x206c32["skinName"] = "mole";
      break;
    case a_zebra:
      _0x206c32["aniName"] = "Zebra";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to ZEBRA! \nPress W to kick side ways!";
      _0x206c32["aniCol"] = "#FFFFFF";
      _0x206c32["skinName"] = "zebra";
      break;
    case a_lion:
      _0x206c32["aniName"] = "Lion";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to LION!\n Press W to release a mighty ROAR (Rawr!)!";
      _0x206c32["aniCol"] = "#f8c923";
      _0x206c32["skinName"] = "lion";
      break;
    case a_bear:
      _0x206c32["aniName"] = "Bear";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20BEAR!\x0a\x20Bears\x20climb\x20through\x20green\x20hills!\x20(Press\x20W\x20to\x20use\x20your\x20claw!)";
      _0x206c32["aniCol"] = "#99591C";
      _0x206c32["skinName"] = "bear";
      break;
    case a_croc:
      _0x206c32["aniName"] = "Croc";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to CROCODILE!\n Press W to bite and drag around animals! \n+ (Now hide in water spots)+ Swim well in Mud, Lakes & Oceans!";
      _0x206c32["aniCol"] = "#30F51C";
      _0x206c32["skinName"] = "croc";
      break;
    case a_hippo:
      _0x206c32["aniName"] = "Hippo";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20HIPPO!\x0aHippos\x20are\x20great\x20swimmers,\x20dominate\x20the\x20Lakes/Oceans/Mud!";
      _0x206c32["aniCol"] = "#945A99";
      _0x206c32["skinName"] = "hippo";
      break;
    case a_rhino:
      _0x206c32["aniName"] = "Rhino";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to RHINO!\n Press W to CHARGE with your mighty horn!";
      _0x206c32["aniCol"] = "#94a3a9";
      _0x206c32["skinName"] = "rhino";
      break;
    case a_shrimp:
      _0x206c32["aniName"] = "Shrimp";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "";
      _0x206c32["aniCol"] = "#f88e37";
      _0x206c32["skinName"] = "shrimp";
      break;
    case a_trout:
      _0x206c32["aniName"] = "Trout";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to TROUT!\nHint: Hold Left-click to RUN! (Uses extra water)";
      _0x206c32["aniCol"] = "#ac8686";
      _0x206c32["skinName"] = "trout";
      break;
    case a_crab:
      _0x206c32["aniName"] = "Crab";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to CRAB!\n Crabs can survive on dry land!\n (On land, Press W to go into your shell!)";
      _0x206c32["aniCol"] = "#bf2408";
      _0x206c32["skinName"] = "crab";
      break;
    case a_squid:
      _0x206c32["aniName"] = "Squid";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to SQUID!\n Squids can use INK when injured (press W!) \n+ you can hide in plankton bushes!";
      _0x206c32["aniCol"] = "#40dda4";
      _0x206c32["skinName"] = "squid";
      break;
    case a_shark:
      _0x206c32["aniName"] = "Shark";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20SHARK!\x0a\x20A\x20vicious\x20predator\x20of\x20the\x20oceans!";
      _0x206c32["aniCol"] = "#999fc6";
      _0x206c32["skinName"] = "shark";
      break;
    case a_seaHorse:
      _0x206c32["aniName"] = "Sea-horse";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "UPGRADED to SEA HORSE!\n An agile hunter!";
      _0x206c32["aniCol"] = "#73BE2F";
      _0x206c32["skinName"] = "seahorse";
      break;
    case a_jellyFish:
      _0x206c32["aniName"] = "Jellyfish";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to JELLYFISH!\n A slowly-turning animal that can grow quite large!";
      _0x206c32["aniCol"] = "#FDB9BA";
      _0x206c32["skinName"] = "jellyfish";
      break;
    case a_turtle:
      _0x206c32["aniName"] = "Turtle";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20TURTLE!\x0a\x20Lives\x20well\x20on\x20land\x20&\x20water!\x20(On\x20land,\x20Press\x20W\x20to\x20go\x20into\x20your\x20shell!)";
      _0x206c32["aniCol"] = "#502E1A";
      _0x206c32["skinName"] = "turtle";
      break;
    case a_stingray:
      _0x206c32["aniName"] = "Stringray";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20STINGRAY!\x0a\x20Use\x20electic\x20shock\x20(Release\x20W\x20key!)\x20to\x20shock\x20animals!\x20\x0a(Takes\x20time\x20to\x20recharge)";
      _0x206c32["aniCol"] = "#164336";
      _0x206c32["skinName"] = "stingray";
      break;
    case a_kraken:
      _0x206c32["aniName"] = "The Kraken";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20THE\x20KRAKEN!\x0a\x20Terrorize\x20the\x20oceans,\x20and\x20be\x20feared\x20by\x20all!\x0a\x20(Release\x20W\x20to\x20use\x20whirlpool\x20ability!)";
      _0x206c32["aniCol"] = "#64a034";
      _0x206c32["skinName"] = "kraken";
      break;
    case a_pufferFish:
      _0x206c32["aniName"] = "Pufferfish";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20PUFFERFISH!\x0a\x20(Hold\x20W\x20to\x20inflate-\x20become\x20spiky,\x20and\x20dangerous\x20to\x20touch!)";
      _0x206c32["aniCol"] = "#6C5C2C";
      _0x206c32["skinName"] = "pufferfish";
      break;
    case a_killerWhale:
      _0x206c32["aniName"] = "Killer Whale";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Killer Whale! \nWhales blow out water when diving! (And sometimes other loot!)";
      _0x206c32["aniCol"] = "#141414";
      _0x206c32["skinName"] = "killerwhale";
      break;
    case a_swordfish:
      _0x206c32["aniName"] = "Swordfish";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\x0a\x20(Press\x20W\x20to\x20rush\x20with\x20your\x20sharp\x20nose!)";
      _0x206c32["aniCol"] = "#689CD7";
      _0x206c32["skinName"] = "swordfish";
      break;
    case a_gorilla:
      _0x206c32["aniName"] = "Gorilla";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Gorillas are very fast on hills/trees!\n Press W to throw bananas! (from trees)";
      _0x206c32["aniCol"] = "#323232";
      _0x206c32["skinName"] = "gorilla";
      break;
    case a_octopus:
      _0x206c32["aniName"] = "Octopus";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Octopus!\nHold W to use your 'Disguise' ability!\n(Hint: wait for prey to bite you- they get stunned!)";
      _0x206c32["aniCol"] = "#ff8340";
      _0x206c32["skinName"] = "octopus";
      break;
    case a_dragn:
      _0x206c32["aniName"] = "Dragon";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n (You're amazing!) \nFly over everything, Hold W to shoot fire!";
      _0x206c32["aniCol"] = "#22FF8A";
      _0x206c32["skinName"] = "dragon";
      break;
    case a_blackDragon:
      _0x206c32["aniName"] = "Black\x20Dragon";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x206c32["aniName"] +
        "!\x0a\x20Black\x20dragons\x20drink\x20lava\x20instead\x20of\x20water!\x20Black\x20dragons\x20only\x20heal\x20on\x20healing\x20stones/lava!";
      _0x206c32["aniCol"] = "black";
      _0x206c32["skinName"] = "blackdragon";
      break;
    case a_giantSpider:
      _0x206c32["aniName"] = "Giant Spider";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Place web around the game to catch prey!";
      _0x206c32["aniCol"] = "black";
      _0x206c32["skinName"] = "giantSpider";
      break;
    case a_cobra:
      _0x206c32["aniName"] = "Cobra";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Hold W to Spit venom, and poison animals with your bite!";
      _0x206c32["aniCol"] = "black";
      _0x206c32["skinName"] = "cobra";
      break;
    case a_boaConstrictor:
      _0x206c32["aniName"] = "Boa Constrictor";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Coil and suffocate other animals!";
      _0x206c32["aniCol"] = "black";
      _0x206c32["skinName"] = "boaConstrictor";
      break;
    case a_trex:
      _0x206c32["aniName"] = "T-REX";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "\x20The\x20Dinosaur!\x0a\x20This\x20ancient\x20dinosaur\x20has\x20powerful\x20jaws\x20that\x20can\x20drag\x20prey\x20around!!";
      _0x206c32["aniCol"] = "#862A2A";
      _0x206c32["skinName"] = "trex";
      break;
    case a_giraffe:
      _0x206c32["aniName"] = "Giraffe";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20Giraffe!\x0aGiraffe\x20have\x20huge\x20legs\x20and\x20stomp\x20anyone\x20in\x20their\x20way!";
      _0x206c32["aniCol"] = "#E9BD23";
      _0x206c32["skinName"] = "giraffe";
      break;
    case a_eagle:
      _0x206c32["aniName"] = "Eagle";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Eagle!\nEagles can fly up other animals in the air! !\n";
      _0x206c32["aniCol"] = "#5b400d";
      _0x206c32["skinName"] = "eagle";
      break;
    case a_arcticFox:
      _0x206c32["aniName"] = "Arctic Fox";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n You can kick players out of hiding holes! (Press W when in one!)\n+ Hide in red berry bushes!";
      _0x206c32["aniCol"] = "#CFCFCF";
      _0x206c32["skinName"] = "arctic/arcticfox";
      break;
    case a_arcticHare:
      _0x206c32["aniName"] = "Arctic Hare";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x206c32["aniName"] +
        "!\n \nPress W to burrow a hole to hide in!";
      _0x206c32["aniCol"] = "#D5D5D5";
      _0x206c32["skinName"] = "arctic/arctichare";
      break;
    case a_yeti:
      _0x206c32["aniName"] = "The Yeti!";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n So it really exists... \n Hold W to turn into snow, release W to freeeeeze!";
      _0x206c32["aniCol"] = "#839eb5";
      _0x206c32["skinName"] = "arctic/yeti";
      break;
    case a_chipmunk:
      _0x206c32["aniName"] = "Chipmunk";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "";
      _0x206c32["aniCol"] = "#A77C30";
      _0x206c32["skinName"] = "arctic/chipmunk";
      break;
    case a_muskox:
      _0x206c32["aniName"] = "Muskox";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Press W to charge with your horns! \nPlus move decently on ice!";
      _0x206c32["aniCol"] = "#231f18";
      _0x206c32["skinName"] = "arctic/muskox";
      break;
    case a_penguin:
      _0x206c32["aniName"] = "Penguin";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Left-click to run!\n (HOLD W to slide FAST on ice)!";
      _0x206c32["aniCol"] = "#FFFFFF";
      _0x206c32["skinName"] = "arctic/penguin";
      break;
    case a_polarBear:
      _0x206c32["aniName"] = "Polar Bear";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Polar bears can climb hills! \n+ They're amazing swimmers!";
      _0x206c32["aniCol"] = "#e4e4e4";
      _0x206c32["skinName"] = "arctic/polarbear";
      break;
    case a_seal:
      _0x206c32["aniName"] = "Seal";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\x0a\x20Seals\x20can\x20slide\x20on\x20ice\x20(Hold\x20W)\x20+\x20can\x20climb\x20hills\x20(rocks\x20too!)";
      _0x206c32["aniCol"] = "#cfcfcf";
      _0x206c32["skinName"] = "arctic/seal";
      break;
    case a_snowLeopard:
      _0x206c32["aniName"] = "Snow\x20leopard";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n Press W to get a speed boost! (Every 8 seconds)!";
      _0x206c32["aniCol"] = "#cfcfcf";
      _0x206c32["skinName"] = "arctic/snowleopard";
      break;
    case a_walrus:
      _0x206c32["aniName"] = "Walrus";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\n You can slide on ice (Hold W) + can climb hills (rocks too!)";
      _0x206c32["aniCol"] = "#633838";
      _0x206c32["skinName"] = "arctic/walrus";
      break;
    case a_reindeer:
      _0x206c32["aniName"] = "Reindeer";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x206c32["aniName"] +
        "!\n Press W to dig up food! \n Your sharp hooves let you turn very well on ice!";
      _0x206c32["aniCol"] = "#a68976";
      _0x206c32["skinName"] = "arctic/reindeer";
      break;
    case a_wolf:
      _0x206c32["aniName"] = "Wolf";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\x0a\x20Wolf\x20paws\x20turn\x20very\x20well\x20on\x20ice!\x0a\x20Press\x20W\x20to\x20howl!";
      _0x206c32["aniCol"] = "#6B6B6B";
      _0x206c32["skinName"] = "arctic/wolf";
      break;
    case a_wolverine:
      _0x206c32["aniName"] = "Wolverine";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x206c32["aniName"] +
        "!\x0a\x20Press\x20W\x20to\x20Let\x20out\x20a\x20Powerful\x20GROWL!\x20(Knocks\x20back\x20prey!)";
      _0x206c32["aniCol"] = "#843A0F";
      _0x206c32["skinName"] = "arctic/wolverine";
      break;
    case a_mammoth:
      _0x206c32["aniName"] = "Mammoth";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\x0a\x20Press\x20W\x20to\x20roll\x20snowballs\x20with\x20your\x20trunk!\x0a\x20The\x20bigger\x20the\x20snowball\x20gets,\x20the\x20longer\x20the\x20freeze!";
      _0x206c32["aniCol"] = "#9d4717";
      _0x206c32["skinName"] = "arctic/mammoth";
      break;
    case a_donkey:
      _0x206c32["aniName"] = "Donkey";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20" +
        _0x206c32["aniName"] +
        "!\n Press W to Kick any animal behind you";
      _0x206c32["aniCol"] = "#8c7c64";
      _0x206c32["skinName"] = "donkey";
      break;
    case a_sabertoothTiger:
      _0x206c32["aniName"] = "Sabertooth Tiger";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Sabertooth Tiger!\nSabertooth Tigers are great swimmers, dominate the Lakes/Oceans/Mud!";
      _0x206c32["aniCol"] = "#945A99";
      _0x206c32["skinName"] = "sabertoothtiger";
      break;
    case a_elephant:
      _0x206c32["aniName"] = "Elephant";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to " +
        _0x206c32["aniName"] +
        "!\x0a\x20Use\x20your\x20long\x20trunk\x20to\x20attack\x20and\x20eat\x20food!";
      _0x206c32["aniCol"] = "#945A99";
      _0x206c32["skinName"] = "elephant";
      break;
    case a_blueWhale:
      _0x206c32["aniName"] = "Blue\x20Whale";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Blue Whale!\n Smash with your powerful tail!";
      _0x206c32["aniCol"] = "#945A99";
      _0x206c32["skinName"] = "bluewhale";
      break;
    case a_hedgehog:
      _0x206c32["aniName"] = "Hedgehog";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Hedgehog!\n (Hold W to become spiky, and dangerous to touch!)";
      _0x206c32["aniCol"] = "#5b400d";
      _0x206c32["skinName"] = "hedgehog";
      break;
    case a_kingCrab:
      _0x206c32["aniName"] = "King Crab";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "UPGRADED to a KING CRAB!";
      _0x206c32["aniCol"] = "#971f0e";
      _0x206c32["skinName"] = "kingcrab";
      break;
    case a_lemming:
      _0x206c32["aniName"] = "Lemming";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "";
      _0x206c32["aniCol"] = "#A77C30";
      _0x206c32["skinName"] = "arctic/lemming";
      break;
    case a_frog:
      _0x206c32["aniName"] = "Frog";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "UPGRADED\x20to\x20Frog!!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "frog/frog";
      break;
    case a_ostrich:
      _0x206c32["aniName"] = "Ostrich";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Ostrich! Lay eggs to hatch babies! \nCommand babies by placing your crosshair (right-click/W)-\n They can attack prey!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "ostrich/ostrich";
      break;
    case a_pelican:
      _0x206c32["aniName"] = "Pelican";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Pelican! \nPick up water (and prey!) in your mouth,\nfly, and drop water on prey! (press W again)";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "pelican/pelican";
      break;
    case a_falcon:
      _0x206c32["aniName"] = "Falcon";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Falcon! \nFly, and do a powerful dive attack! Aim it well.";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "falcon/falcon";
      break;
    case a_snowyOwl:
      _0x206c32["aniName"] = "Snowy Owl";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] =
        "UPGRADED to Snowy Owl!\n Aim the crosshair, \n right click/W when it's on top of prey, to attack!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "snowyowl/snowyowl";
      break;
    case a_ostrichBaby:
      _0x206c32["aniName"] = "Baby\x20Ostrich";
      _0x206c32["aniDesc"] = "";
      _0x206c32["upgradeText"] = "UPGRADED\x20to\x20Baby\x20Ostrich!!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "ostrich/ostrich-baby";
      break;
    case a_phoenix:
      _0x206c32["aniName"] = "Phoenix";
      _0x206c32["upgradeText"] =
        "UPGRADED\x20to\x20Phoenix!\x0aCreate\x20powerful\x20fire\x20tornados\x20to\x20burn\x20your\x20enemies\x20alive!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "phoenix/phoenix";
      break;
    case a_seaMonster:
      _0x206c32["aniName"] = "Sea\x20Monster";
      _0x206c32["upgradeText"] = "UPGRADED to Sea Monster!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "seamonster";
      break;
    case a_landMonster:
      _0x206c32["aniName"] = "Land Monster";
      _0x206c32["upgradeText"] = "UPGRADED to Land Monster!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "landmonster";
      break;
    case a_iceMonster:
      _0x206c32["aniName"] = "Ice Monster";
      _0x206c32["upgradeText"] = "UPGRADED to Ice Monster!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "icemonster";
      break;
    case a_dinoMonster:
      _0x206c32["aniName"] = "Dino Monster";
      _0x206c32["upgradeText"] = "UPGRADED to Dino Monster!";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "dinomonster";
      break;
    case a_pigeon:
      _0x206c32["aniName"] = "Pigeon";
      _0x206c32["upgradeText"] =
        "UPGRADED to Pigeon!\nHold right click (or W) to fly!\n";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "pigeon/pigeon";
      break;
    case a_toucan:
      _0x206c32["aniName"] = "Toucan";
      _0x206c32["upgradeText"] =
        "UPGRADED to Toucan!\nHold right click (or W) to fly!(HINT: Start flying from a fruit tree or bush to throw fruit upon landing!)";
      _0x206c32["aniCol"] = "#FF9000";
      _0x206c32["skinName"] = "toucan/toucan";
      break;
    default:
      ((_0x206c32["aniName"] = "(Animal)"),
        (_0x206c32["aniDesc"] = ""),
        (_0x206c32["aniCol"] = "#000000"),
        (_0x206c32["upgradeText"] = "UPGRADED!"));
  }
  return _0x206c32;
};
_0x26202f["prototype"]["loadAnimalSkinImg"] = function () {
  var _0x3046a8 = this["getSkinName"]();
  this["loadedSkinImg"] = null;
  _0x3046a8 &&
    !_0x3357cb &&
    (this["loadedSkinImg"] = _0x16cb24("./skins/" + _0x3046a8 + ".png"));
};
_0x26202f["prototype"]["getIdealOpacity"] = function () {
  return this["flag_underWater"] ||
    (this["flag_usingAbility"] &&
      (this["animalType"] == a_mole ||
        this["animalType"] == a_octopus ||
        this["animalType"] == a_yeti))
    ? 0x0
    : 0x1;
};
_0x26202f["prototype"]["isAnimalInside1v1Arena"] = function () {
  return null == _0x331e88 ||
    !_0x23de42 ||
    (_0x331e88["p1ID"] != this["id"] && _0x331e88["p2ID"] != this["id"])
    ? !0x1
    : !0x0;
};
_0x26202f["prototype"]["setStealth"] = function () {
  if (this.flag_isInArena) this["idealOp"] = 0.6;
  else if (this["flag_stealth"] || this["flag_inHidingHole"])
    this["idealOp"] = this["animalType"] == a_seaHorse ? 0x0 : 0.2;
};
_0x26202f["prototype"]["idealOp"] = 0x1;
_0x26202f["prototype"]["customDraw"] = function (_0x19a2b2) {
  this["preLoad"]();
  _0x19a2b2 = this["animalInfo"]();
  var _0x4de043 = _0x19a2b2["aniCol"];
  this["skinImgName"] = _0x19a2b2["skinName"];
  this["skinNotLoadedColor"] = _0x4de043;
  switch (this["animalType"]) {
    case a_pufferFish:
    case a_muskox:
    case a_swordfish:
    case a_turtle:
    case a_croc:
      tailLen = 0.16 * this["rad"];
  }
  this["loadAnimalSkinImg"]();
  _0x5cf09b["save"]();
  _0x5cf09b["rotate"](this["angle"]);
  _0x4de043 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
  _0x19a2b2 = 0.7 * Math["sin"](((0x2 * Math["PI"]) / 2.5) * _0x4de043);
  this["flag_eff_wobbling"] &&
    ((_0x4de043 = _0x1e0ff5(_0x4de043, 1.25, 0.1, 0x2)),
    (this["rad"] += _0x4de043));
  this["idealOp"] = this["getIdealOpacity"]();
  this["setStealth"]();
  this["flag_flying"] &&
    this["id"] != joystickDirArrowAngle &&
    (this["idealOp"] = 0.6);
  this["underwaterA"] += 0.1 * (this["idealOp"] - this["underwaterA"]);
  _0x5cf09b["globalAlpha"] *= this["underwaterA"];
  if (this["flag_eff_invincible"]) {
    var _0x4de043 = 0.3,
      _0x5ddadf = 0.5 * (0x1 - _0x4de043);
    _0x5cf09b["globalAlpha"] *=
      _0x4de043 +
      _0x5ddadf +
      _0x5ddadf *
        Math["sin"](
          ((0x2 * Math["PI"]) / 0x1) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        );
  }
  this["outlineW"] = 0x2 + _0x19a2b2;
  if (
    !(
      this["dead"] ||
      this["flag_underWater"] ||
      (this["animalType"] == a_mole && this["flag_usingAbility"]) ||
      this["flag_underWater"]
    )
  ) {
    var _0x1c2e78 = this["getOutlineColor"]();
    0x0 != this["killerId"] ||
    (this["flag_flying"] && this["id"] == joystickDirArrowAngle) ||
    (_0x525408 &&
      _0x1c2e78 != col_edibleOutline &&
      _0x1c2e78 != col_dangerOutline)
      ? (this["outlineW"] = 0x0)
      : this["drawAnimalUnderSkinCircle"](_0x1c2e78);
  }
  this["drawAnimalSkin"](_0x1c2e78);
  _0x5cf09b["restore"]();
  this["drawTopEffects"]();
  this["flag_lowWat"] &&
    ((_0x4de043 = 0.2),
    (_0x5ddadf = 0.5 * (0.8 - _0x4de043)),
    (_0x1c2e78 =
      _0x4de043 +
      _0x5ddadf +
      _0x5ddadf *
        Math["sin"](((0x2 * Math["PI"]) / 1.2) * (_0x2d5a16 / 0x3e8))),
    _0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = _0x1c2e78),
    (_0x5cf09b["fillStyle"] =
      this["animalType"] == a_blackDragon ||
      this["animalType"] == a_phoenix ||
      this["animalType"] == a_landMonster ||
      (this["animalType"] == a_toucan && 0x4 == this["animalSpecies"])
        ? col_lava
        : this["animalType"] == a_seaMonster
          ? col_air
          : this["animalType"] == a_pterodactyl
            ? col_energy
            : col_wat1),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](0x0, this["rad"] + 0x5, 0x5, 0x0, 0x2 * Math["PI"]),
    _0x5cf09b["fill"](),
    _0x5cf09b["restore"]());
  this["flag_isInArena"] || this["drawNickName"](this["idealOp"]);
  this["drawCustomUIForAni"]();
};
_0x26202f["prototype"]["shakeOffsetX"] = 0x0;
_0x26202f["prototype"]["shakeOffsetY"] = 0x0;
_0x26202f["prototype"]["drawAnimalSkin"] = function (_0x43c3fa) {
  _0x5cf09b["save"]();
  if (this["flag_eff_shivering"]) {
    var _0x5040c4 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x5c2321 = this["rad"] * this["shiverF"];
    this["shakeOffsetX"] =
      _0x5c2321 * Math["sin"](((0x2 * Math["PI"]) / 0.1) * _0x5040c4);
    _0x5c2321 = this["rad"] * this["shiverF"];
    this["shakeOffsetY"] =
      _0x5c2321 * Math["sin"](((0x2 * Math["PI"]) / 0.05) * _0x5040c4);
    _0x5cf09b["translate"](-this["shakeOffsetX"], -this["shakeOffsetY"]);
  }
  this["beforeDrawAnimalSkin"]();
  this["drawUnderSkinTail"](_0x43c3fa);
  this["drawUnderSkinImgOutline"]();
  this["drawUnderSkinImg"]();
  this["drawSkinImg"]();
  this["drawOnTopOfSkinImg"]();
  _0x5cf09b["restore"]();
};
_0x26202f["prototype"]["beforeDrawAnimalSkin"] = function (_0x3fc96f) {};
_0x26202f["prototype"]["drawUnderSkinTail"] = function (_0x8b9533) {
  if (
    !(0x0 < this["killerId"] || this["flag_underWater"]) &&
    this["animalType"] != a_rabbit &&
    this["animalType"] != a_mouse &&
    this["animalType"] != a_crab
  ) {
    var _0x247f7a = this["animalInfo"]()["aniCol"],
      _0x23a5af = 0.1 * this["rad"],
      _0x381c3b =
        0x4 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 0x5) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        ),
      _0x1cd1b8 = 2.5 * this["outlineW"],
      _0x5ce519 = Math["PI"] / 0xb4;
    _0x5cf09b["fillStyle"] = this["flag_tailBitten"]
      ? col_dangerOutline
      : 0x0 < _0x1eed9e[this["animalType"] - 0x1] &&
          this["id"] != joystickDirArrowAngle
        ? col_edibleOutline
        : _0x8b9533;
    (_0x525408 && _0x5cf09b["fillStyle"] != col_outline_land) ||
      (_0x5cf09b["beginPath"](),
      _0x5cf09b["moveTo"](
        (this["rad"] - this["outlineW"] + 0x1) *
          Math["cos"]((282.5 + _0x1cd1b8) * _0x5ce519),
        (this["rad"] - this["outlineW"] + 0x1) * Math["sin"](282.5 * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] - this["outlineW"] + 0x1) *
          Math["cos"]((257.5 - _0x1cd1b8) * _0x5ce519),
        (this["rad"] - this["outlineW"] + 0x1) * Math["sin"](257.5 * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] + _0x23a5af + this["outlineW"]) *
          Math["cos"]((0x10e + _0x381c3b) * _0x5ce519),
        (this["rad"] + _0x23a5af + this["outlineW"]) *
          Math["sin"]((0x10e + _0x381c3b) * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] - this["outlineW"] + 0x1) *
          Math["cos"]((282.5 + _0x1cd1b8) * _0x5ce519),
        (this["rad"] - this["outlineW"] + 0x1) * Math["sin"](282.5 * _0x5ce519),
      ),
      _0x5cf09b["fill"]());
    _0x525408 ||
      (this["loadedSkinImg"] && !this["flag_tailBitten"]) ||
      ((_0x5cf09b["fillStyle"] = this["flag_tailBitten"]
        ? col_dangerOutline
        : _0x247f7a),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["moveTo"](
        (this["rad"] - this["outlineW"]) * Math["cos"](282.5 * _0x5ce519),
        (this["rad"] - this["outlineW"]) * Math["sin"](282.5 * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] - this["outlineW"]) * Math["cos"](257.5 * _0x5ce519),
        (this["rad"] - this["outlineW"]) * Math["sin"](257.5 * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] + _0x23a5af) *
          Math["cos"]((0x10e + _0x381c3b) * _0x5ce519),
        (this["rad"] + _0x23a5af) *
          Math["sin"]((0x10e + _0x381c3b) * _0x5ce519),
      ),
      _0x5cf09b["lineTo"](
        (this["rad"] - this["outlineW"]) * Math["cos"](282.5 * _0x5ce519),
        (this["rad"] - this["outlineW"]) * Math["sin"](282.5 * _0x5ce519),
      ),
      _0x5cf09b["fill"]());
  }
};
_0x26202f["prototype"]["drawAnimalUnderSkinCircle"] = function (_0xbe40eb) {
  this["flag_isGrabbed"] ||
    (0x1 == this["playerNum"]
      ? (_0xbe40eb = "cyan")
      : 0x2 == this["playerNum"]
        ? (_0xbe40eb = "yellow")
        : this["flag_eff_isOnSpiderWeb"] && (_0xbe40eb = "white"),
    _0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = this["isAnimalInside1v1Arena"]()
      ? 0.3
      : this["idealOp"]),
    _0x2da197(0x0, 0x0, this["rad"], _0xbe40eb),
    _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["drawCustomUIForAni"] = function () {
  _0x5b6c49 == _0x53a299 && _0x266c3f && _0x266c3f["drawPlayerUI"](this);
};
_0x26202f["prototype"]["hasMultipleSpecies"] = function () {
  return !0x1;
};
_0x26202f["prototype"]["drawNickName"] = function (_0x2a4467) {
  0x0 != _0x2a4467 &&
    ((this["nickNameA"] += 0.1 * (_0x2a4467 - this["nickNameA"])),
    this["nickName"] &&
      this["nickTXT"] &&
      !_0x300d10 &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = this["dead"]
        ? _0x5cf09b["globalAlpha"] * (0x1 - this["moveUpdF"])
        : 0x1),
      (_0x5cf09b["globalAlpha"] *= this["nickNameA"]),
      (this["nickTXT"]["x"] = 0x0),
      (this["nickTXT"]["y"] = this["rad"] + 0x9),
      (_0x2a4467 = this["flag_isDevMode"] ? "yellow" : "#FFFFFF"),
      null != _0x171235 &&
        _0x171235["id"] == this["id"] &&
        (_0x2a4467 = "cyan"),
      this["nickTXT"]["setColor"](_0x2a4467),
      this["nickTXT"]["draw"](),
      _0x5cf09b["restore"]()));
};
_0x26202f["prototype"]["drawUnderWater"] = function () {
  if (
    this["flag_underWater"] ||
    (this["flag_usingAbility"] && this["animalType"] == a_mole)
  )
    (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"]),
      this["drawWhenUnderwater"](),
      _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["drawUnderSkinImgOutline"] = function () {
  this["drawUnderWater"]();
  if (this["flag_eff_stunk"]) {
    _0x5cf09b["save"]();
    var _0x6a4069 = 0.3,
      _0x3405be = 0.5 * (0x1 - _0x6a4069),
      _0x6a4069 =
        _0x6a4069 +
        _0x3405be +
        _0x3405be *
          Math["sin"](
            ((0x2 * Math["PI"]) / 0x1) *
              ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
          );
    _0x5cf09b["globalAlpha"] *= _0x6a4069;
    _0x2da197(0x0, 0x0, this["rad"] + 2.6 * _0x6a4069, "brown");
    _0x5cf09b["restore"]();
  }
  this["flag_iceSliding"] &&
    ((_0x6a4069 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    (_0x6a4069 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 0.75) * _0x6a4069)),
    (_0x3405be = _0x5cf09b["globalAlpha"]),
    (_0x5cf09b["globalAlpha"] *= 0.8 - 0.2 * _0x6a4069),
    _0x2da197(
      0x0,
      0.3 * this["rad"],
      this["rad"] * (0.9 + 0.15 * _0x6a4069),
      "#7BB7BB",
    ),
    _0x2da197(
      0x0,
      0.3 * -this["rad"],
      this["rad"] * (1.05 + 0.1 * _0x6a4069),
      "#7BB7BB",
    ),
    (_0x5cf09b["globalAlpha"] = _0x3405be));
  !this["flag_usingAbility"] ||
    (this["animalType"] != a_deer && this["animalType"] != a_reindeer) ||
    ((_0x6a4069 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    (_0x6a4069 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x6a4069)),
    (_0x3405be = _0x5cf09b["globalAlpha"]),
    (_0x5cf09b["globalAlpha"] *= 0.8),
    _0x2da197(
      0x0,
      0.3 * this["rad"],
      this["rad"] * (0.9 + 0.12 * _0x6a4069),
      "#7F582B",
    ),
    _0x2da197(
      0x0,
      0.3 * -this["rad"],
      this["rad"] * (1.05 + 0.09 * _0x6a4069),
      "#7F582B",
    ),
    (_0x5cf09b["globalAlpha"] = _0x3405be));
  _0x6a4069 = this["flag_eff_frozen"] || this["flag_cold"] ? 0x1 : 0x0;
  this["frozenEffA"] += 0.1 * (_0x6a4069 - this["frozenEffA"]);
  0.01 < this["frozenEffA"] &&
    ((_0x3405be = _0x5cf09b["globalAlpha"]),
    (_0x5cf09b["globalAlpha"] *= this["frozenEffA"]),
    _0x2da197(0x0, 0x0, this["rad"] + 1.6 * this["frozenEffA"], "white"),
    (_0x5cf09b["globalAlpha"] = _0x3405be));
  _0x6a4069 = this["flag_eff_healing"] ? 0x1 : 0x0;
  this["effA_healing"] += 0.1 * (_0x6a4069 - this["effA_healing"]);
  0.01 < this["effA_healing"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] *= this["effA_healing"]),
    _0x2da197(0x0, 0x0, this["rad"] + 2.6 * this["effA_healing"], "purple"),
    _0x5cf09b["restore"]());
  this["effect_aloeveraHeal"](!0x0);
  _0x6a4069 = this["flag_eff_hot"] ? 0x1 : 0x0;
  this["effA_hot"] += 0.1 * (_0x6a4069 - this["effA_hot"]);
  0.01 < this["effA_hot"] &&
    (_0x5cf09b["save"](),
    (_0x6a4069 = 0.3),
    (_0x3405be = 0.5 * (0x1 - _0x6a4069)),
    (_0x5cf09b["globalAlpha"] *=
      _0x6a4069 +
      _0x3405be +
      _0x3405be *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    _0x2da197(
      0x0,
      0x0,
      this["rad"] + 2.6 * this["effA_hot"],
      "rgba(249, 212, 77, 0.5)",
    ),
    _0x5cf09b["restore"]());
  _0x6a4069 = this["flag_eff_poison"] ? 0x1 : 0x0;
  this["effA_poison"] += 0.1 * (_0x6a4069 - this["effA_poison"]);
  0.01 < this["effA_poison"] &&
    (_0x5cf09b["save"](),
    (_0x6a4069 = 0.3),
    (_0x3405be = 0.5 * (0x1 - _0x6a4069)),
    (_0x5cf09b["globalAlpha"] *=
      _0x6a4069 +
      _0x3405be +
      _0x3405be *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_poison"]),
    _0x2da197(0x0, 0x0, this["rad"] + 2.6 * this["effA_poison"], "#7FF600"),
    _0x5cf09b["restore"]());
  _0x6a4069 =
    this["flag_eff_bleeding"] || this["flag_eff_wobbling"] ? 0x1 : 0x0;
  this["effA_bleeding"] += 0.1 * (_0x6a4069 - this["effA_bleeding"]);
  0.01 < this["effA_bleeding"] &&
    (_0x5cf09b["save"](),
    (_0x6a4069 = 0.3),
    (_0x3405be = 0.5 * (0x1 - _0x6a4069)),
    (_0x5cf09b["globalAlpha"] *=
      _0x6a4069 +
      _0x3405be +
      _0x3405be *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_bleeding"]),
    _0x2da197(
      0x0,
      0x0,
      this["rad"] + 2.6 * this["effA_bleeding"],
      this["flag_eff_wobbling"] ? "brown" : "red",
    ),
    _0x5cf09b["restore"]());
  _0x6a4069 = this["flag_eff_slimed"] ? 0x1 : 0x0;
  this["effA_slimed"] += 0.1 * (_0x6a4069 - this["effA_slimed"]);
  0.01 < this["effA_slimed"] &&
    (_0x5cf09b["save"](),
    (_0x6a4069 = 0.3),
    (_0x3405be = 0.5 * (0x1 - _0x6a4069)),
    (_0x5cf09b["globalAlpha"] *=
      _0x6a4069 +
      _0x3405be +
      _0x3405be *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_slimed"]),
    _0x2da197(0x0, 0x0, this["rad"] + 2.6 * this["effA_slimed"], "grey"),
    _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["drawUnderSkinImg"] = function () {};
_0x26202f["prototype"]["drawWhenUnderwater"] = function () {
  var _0x36b3d0 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
    _0x3603d7 = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 1.5) * _0x36b3d0);
  this["animalType"] == a_croc && (_0x5cf09b["globalAlpha"] *= 0.3);
  var _0x4b20a8 = this["flag_underWater"] ? "#4E71C3" : "#7E6A35";
  this["animalType"] == a_phoenix && (_0x4b20a8 = "#f9d43b");
  _0x5cf09b["fillStyle"] = _0x4b20a8;
  _0x4b20a8 = this["flag_underWater"] ? 0.15 * this["rad"] : 0.1 * this["rad"];
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    -0.33 * this["rad"],
    Math["max"](0x0, _0x4b20a8 + _0x3603d7),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    -0.32 * this["rad"],
    Math["max"](0x0, _0x4b20a8 - _0x3603d7),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    0.36 * this["rad"],
    Math["max"](0x0, _0x4b20a8 + _0x3603d7),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    0.35 * this["rad"],
    Math["max"](0x0, _0x4b20a8 - _0x3603d7),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  this["animalType"] == a_shark
    ? ((_0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"]),
      (_0x5cf09b["fillStyle"] = "#73799b"),
      _0x5cf09b["beginPath"](),
      (_0x36b3d0 = this["rad"]),
      (_0x3603d7 = 0.25 * _0x36b3d0),
      _0x5cf09b["moveTo"](-0.07 * _0x36b3d0, _0x3603d7),
      _0x5cf09b["lineTo"](0x0, _0x3603d7 - 0.5 * _0x36b3d0),
      _0x5cf09b["lineTo"](0.35 * _0x36b3d0, _0x3603d7),
      _0x5cf09b["closePath"](),
      _0x5cf09b["fill"]())
    : this["animalType"] == a_killerWhale
      ? _0x2da197(0x0, 0.2 * this["rad"], 0.12 * this["rad"], "#4D4D4D")
      : this["animalType"] == a_blueWhale
        ? _0x2da197(0x0, 0.45 * this["rad"], 0.08 * this["rad"], "#202A65")
        : this["animalType"] == a_kingCrab
          ? ((_0x36b3d0 = _0x1e0ff5(_0x36b3d0, 0x1, 0x1, 0x1)),
            _0x5cf09b["save"](),
            _0x5cf09b["rotate"](_0x52a3b5(0x28)),
            _0x5cf09b["scale"](0x1, 0x2),
            (_0x5cf09b["globalAlpha"] = 0.08),
            _0x2da197(
              0x1 * this["rad"],
              0.2 * this["rad"],
              0.1 * this["rad"] + 0.1 * this["rad"] * _0x36b3d0,
              "#B32E10",
            ),
            (_0x5cf09b["globalAlpha"] = 0.2),
            _0x2da197(
              0x1 * this["rad"],
              0.2 * this["rad"],
              0.15 * this["rad"],
              "#B32E10",
            ),
            _0x5cf09b["restore"](),
            _0x5cf09b["save"](),
            (_0x5cf09b["globalAlpha"] = 0x1),
            _0x5cf09b["rotate"](_0x52a3b5(-0x28)),
            _0x5cf09b["scale"](0x1, 0x2),
            (_0x5cf09b["globalAlpha"] = 0.08),
            _0x2da197(
              -0x1 * this["rad"],
              0.2 * this["rad"],
              0.1 * this["rad"] + 0.1 * this["rad"] * -_0x36b3d0,
              "#B32E10",
            ),
            (_0x5cf09b["globalAlpha"] = 0.2),
            _0x2da197(
              -0x1 * this["rad"],
              0.2 * this["rad"],
              0.15 * this["rad"],
              "#B32E10",
            ),
            _0x5cf09b["restore"]())
          : this["animalType"] == a_kraken
            ? ((_0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"]),
              _0x2da197(
                0.4 * this["rad"],
                0.75 * this["rad"],
                0.12 * this["rad"],
                "#598b30",
              ),
              _0x2da197(
                0.65 * this["rad"],
                0.55 * this["rad"],
                0.1 * this["rad"],
                "#64a034",
              ),
              _0x2da197(
                -0.4 * this["rad"],
                0.75 * this["rad"],
                0.12 * this["rad"],
                "#64a034",
              ),
              _0x2da197(
                -0.65 * this["rad"],
                0.55 * this["rad"],
                0.1 * this["rad"],
                "#598b30",
              ))
            : this["animalType"] == a_trex &&
              (_0x5cf09b["save"](),
              (_0x5cf09b["globalAlpha"] = 0.2),
              _0x5cf09b["scale"](0x1, 0x2),
              _0x2da197(0x0, 0.24 * this["rad"], 0.08 * this["rad"], "#202A65"),
              _0x2da197(
                0x0,
                -0.02 * this["rad"],
                0.06 * this["rad"],
                "#202A65",
              ),
              _0x2da197(
                0x0,
                -0.28 * this["rad"],
                0.05 * this["rad"],
                "#202A65",
              ),
              _0x2da197(
                0x0,
                -0.54 * this["rad"],
                0.04 * this["rad"],
                "#202A65",
              ),
              _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["shiveringStartT"] = 0x0;
_0x26202f["prototype"]["flag_eff_shivering"] = !0x1;
_0x26202f["prototype"]["flag_inHidingHole"] = !0x1;
_0x26202f["prototype"]["effect_shivering"] = function () {
  0x0 == this["shiveringStartT"] && this["flag_eff_shivering"]
    ? (this["shiveringStartT"] = +new Date())
    : this["flag_eff_shivering"] || (this["shiveringStartT"] = 0x0);
  this["flag_eff_shivering"] &&
    0x0 == (0xa * (+new Date() - this["shiveringStartT"])) % 0xa &&
    ((this["eff_shiver_shakeX"] = Math["round"](0xa * Math["random"]())),
    (this["eff_shiver_shakeX"] = Math["round"](0xa * Math["random"]())));
};
if (0.01 < this["effA_healing"]) {
  _0x5cf09b["save"]();
  var _0xa914c7 = 0.3;
  _0x5cf09b["globalAlpha"] =
    _0x5cf09b["globalAlpha"] * _0xa914c7 * this["effA_healing"];
  _0x2da197(
    0x0,
    0x0,
    Math["max"](0x0, this["rad"] - this["outlineW"]),
    "#ef24ed",
  );
  _0x5cf09b["restore"]();
}
_0x26202f["prototype"]["effect_aloeveraHeal"] = function (_0x54f124) {
  var _0x318698 = this["flag_eff_aloeveraHealing"] ? 0.9 : 0x0;
  void 0x0 == this["effA_aloeveraHealing"] &&
    (this["effA_aloeveraHealing"] = 0x0);
  this["effA_aloeveraHealing"] +=
    0.1 * (_0x318698 - this["effA_aloeveraHealing"]);
  0.01 < this["effA_aloeveraHealing"] &&
    ((_0x318698 = 0.5 * (0.2 - 0.05)),
    (_0x318698 =
      0.05 +
      _0x318698 +
      _0x318698 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 0.8) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    _0x54f124
      ? (_0x5cf09b["save"](),
        (_0x5cf09b["globalAlpha"] *= _0x318698),
        _0x2da197(
          0x0,
          0x0,
          this["rad"] + 2.6 * this["effA_aloeveraHealing"],
          "#539C38",
        ))
      : (_0x5cf09b["save"](),
        (_0x5cf09b["globalAlpha"] *= _0x318698),
        _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"]), "#539C38")),
    _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["effect_sweatPoisoned"] = function () {
  var _0x32f823 = this["flag_eff_sweatPoisoned"] ? 0x1 : 0x0;
  void 0x0 == this["effA_sweatPoisoned"] && (this["effA_sweatPoisoned"] = 0x0);
  this["effA_sweatPoisoned"] += 0.1 * (_0x32f823 - this["effA_sweatPoisoned"]);
  0.01 < this["effA_sweatPoisoned"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] *=
      0.3 +
      0.35 +
      0.35 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    _0x2da197(
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - this["outlineW"]),
      col_rgba_sweat,
    ),
    _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["skinRad"] = 0x0;
_0x26202f["prototype"]["skinScale"] = 0x0;
_0x26202f["prototype"]["setSkinScale"] = function () {
  this["skinRad"] = this["rad"] - this["outlineW"];
  this["skinScale"] = 0x1f4 / 0x154;
};
_0x26202f["prototype"]["basicDrawSkinImg"] = function () {
  this["setSkinScale"]();
  var _0x278d02 = this["skinScale"],
    _0x35cf98 = this["skinRad"];
  this["loadedSkinImg"]
    ? this["animalType"] == a_trex || this["_animalType"] == a_trex
      ? ((overSizeOffset = this["skinRad"] / 0x2),
        _0x5cf09b["drawImage"](
          this["loadedSkinImg"],
          -_0x35cf98 - overSizeOffset,
          -_0x35cf98 - overSizeOffset,
          0x2 * _0x35cf98 * _0x278d02,
          2.4 * _0x35cf98 * _0x278d02,
        ))
      : _0x5cf09b["drawImage"](
          this["loadedSkinImg"],
          -_0x35cf98 * _0x278d02,
          -_0x35cf98 * _0x278d02,
          0x2 * _0x35cf98 * _0x278d02,
          0x2 * _0x35cf98 * _0x278d02,
        )
    : ((_0x5cf09b["fillStyle"] = this["skinNotLoadedColor"]),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - this["outlineW"]),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"]());
};
_0x26202f["prototype"]["preLoad"] = function () {};
_0x26202f["prototype"]["shiverF"] = 0.02;
_0x26202f["prototype"]["drawSkinImg"] = function () {
  this["basicDrawSkinImg"]();
  this["drawSkinCustomization"]();
};
_0x26202f["prototype"]["drawSkinCustomization"] = function () {};
_0x26202f["prototype"]["drawOnTopOfSkinImg"] = function () {
  if (!this["loadedSkinImg"]) {
    _0x5cf09b["save"]();
    var _0x213b47 = Math["max"](0x1, this["rad"] / 0x19);
    _0x5cf09b["scale"](_0x213b47, _0x213b47);
    this["drawEyeAtPos"](0x6, 0.32 * this["rad"]);
    this["drawEyeAtPos"](-0x6, 0.32 * this["rad"]);
    _0x5cf09b["restore"]();
  }
  if (this["animalType"] == a_rhino) {
    _0x5cf09b["fillStyle"] = "#E5CF79";
    _0x5cf09b["beginPath"]();
    var _0x213b47 = this["rad"] - this["outlineW"],
      _0x142eeb = 0x1 * _0x213b47;
    _0x5cf09b["moveTo"](-0.16 * _0x213b47, _0x142eeb);
    _0x5cf09b["lineTo"](
      0x0,
      _0x213b47 * (this["flag_usingAbility"] ? 1.41 : 0.7),
    );
    _0x5cf09b["lineTo"](0.153 * _0x213b47, _0x142eeb);
    _0x5cf09b["closePath"]();
    _0x5cf09b["fill"]();
  }
  this["flag_usingAbility"] &&
    this["animalType"] == a_yeti &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"]),
    (_0x142eeb = _0x16cb24("img/snowball.png"))
      ? ((_0x213b47 = this["rad"]),
        _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2),
        _0x5cf09b["drawImage"](
          _0x142eeb,
          -_0x213b47,
          -_0x213b47,
          0x2 * _0x213b47,
          0x2 * _0x213b47,
        ))
      : this["drawOutlinedCircle"]("", "white"),
    _0x5cf09b["restore"]());
};
_0x26202f["prototype"]["drawTopEffects"] = function () {
  this["effect_aloeveraHeal"]();
  var _0x307a6a = this["flag_eff_stunned"] ? 0x1 : 0x0;
  this["stunA"] += 0.1 * (_0x307a6a - this["stunA"]);
  if (0.01 < this["stunA"]) {
    _0x5cf09b["save"]();
    var _0x4dffda = 2.5,
      _0x4dffda = (_0x2d5a16 % (0x3e8 * _0x4dffda)) / (0x3e8 * _0x4dffda);
    _0x5cf09b["rotate"](0x2 * _0x4dffda * Math["PI"]);
    _0x5cf09b["globalAlpha"] *= this["stunA"];
    var _0x2b2919 = 0.2 * this["rad"],
      _0x4dffda = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x307a6a =
        (0.5 + 0.07 * _0x2b2919) *
        Math["sin"](((0x2 * Math["PI"]) / 0x1) * _0x4dffda);
    _0x5cf09b["fillStyle"] = "#F3D444";
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      -0.22 * this["rad"],
      -0.22 * this["rad"],
      Math["max"](0x0, _0x2b2919 + _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.22 * this["rad"],
      -0.22 * this["rad"],
      Math["max"](0x0, _0x2b2919 - _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.22 * this["rad"],
      0.22 * this["rad"],
      Math["max"](0x0, _0x2b2919 + _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      -0.22 * this["rad"],
      0.22 * this["rad"],
      Math["max"](0x0, _0x2b2919 - _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["restore"]();
  }
  _0x307a6a = this["flag_eff_onFire"] ? 0x1 : 0x0;
  this["onFireEffA"] += 0.1 * (_0x307a6a - this["onFireEffA"]);
  if (0.01 < this["onFireEffA"])
    if (
      ((_0x307a6a = 0.15),
      (_0x2b2919 = 0.5 * (0.4 - _0x307a6a)),
      (_0x307a6a =
        _0x307a6a +
        _0x2b2919 +
        _0x2b2919 *
          Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8))),
      _0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] =
        _0x5cf09b["globalAlpha"] * _0x307a6a * this["onFireEffA"]),
      _0x2da197(0x0, 0x0, Math["max"](0x0, this["rad"]), "orange"),
      _0x5cf09b["restore"](),
      _0x525408)
    ) {
      if (
        ((_0x307a6a = 0.5),
        (_0x2b2919 = 0.5 * (0x1 - _0x307a6a)),
        (_0x307a6a =
          _0x307a6a +
          _0x2b2919 +
          _0x2b2919 *
            Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8))),
        (_0x2b2919 = _0x16cb24("img/fire/0.png")))
      )
        ((_0x3cf994 = 0x0 - 0.3 * this["rad"]),
          (_0x3c3e52 = 0.2 * this["rad"] - 0.3 * this["rad"]),
          (_0x456e8b = (0x1 * this["rad"] * (0x2 + 0x2 * _0x307a6a)) / 0x3),
          (_0x22ce3e = 0x1 * this["rad"] * _0x307a6a),
          (_0x4fe39f = 0.5),
          (_0x6d43c3 = 0.95),
          _0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] =
            _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x307a6a),
          _0x5cf09b["drawImage"](
            _0x2b2919,
            _0x3cf994 + _0x456e8b * -_0x4fe39f,
            _0x3c3e52 + _0x22ce3e * -_0x6d43c3,
            _0x456e8b,
            _0x22ce3e,
          ),
          (_0x5cf09b["globalAlpha"] =
            _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x307a6a),
          _0x5cf09b["drawImage"](
            _0x2b2919,
            _0x3cf994 + 0.5 * this["rad"] + _0x456e8b * -_0x4fe39f,
            _0x3c3e52 + 0.5 * this["rad"] + _0x22ce3e * -_0x6d43c3,
            _0x456e8b,
            _0x22ce3e,
          ),
          _0x5cf09b["restore"]());
    } else {
      var _0x307a6a = 0.5,
        _0x2b2919 = 0.5 * (0x1 - _0x307a6a),
        _0x307a6a =
          _0x307a6a +
          _0x2b2919 +
          _0x2b2919 *
            Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8)),
        _0x3e814f = Math["trunc"](_0x2d5a16 / 0x96) % 0x5,
        _0x2b2919 = _0x16cb24(
          "img/fire/0/" + (Math["trunc"](_0x2d5a16 / 0x64) % 0x5) + ".png",
        ),
        _0x3e814f = _0x16cb24("img/fire/0/" + _0x3e814f + ".png");
      if (_0x2b2919 || _0x3e814f) {
        var _0x3cf994 = 0x0 - 0.3 * this["rad"],
          _0x3c3e52 = 0.2 * this["rad"] - 0.3 * this["rad"],
          _0x456e8b = (0x1 * this["rad"] * (0x2 + 0x2 * _0x307a6a)) / 0x3,
          _0x22ce3e = 0x1 * this["rad"] * _0x307a6a,
          _0x4fe39f = 0.5,
          _0x6d43c3 = 0.95;
        _0x5cf09b["save"]();
        _0x2b2919 &&
          ((_0x5cf09b["globalAlpha"] =
            _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x307a6a),
          _0x5cf09b["drawImage"](
            _0x2b2919,
            _0x3cf994 + _0x456e8b * -_0x4fe39f,
            _0x3c3e52 + _0x22ce3e * -_0x6d43c3,
            _0x456e8b,
            _0x22ce3e,
          ));
        _0x3e814f &&
          ((_0x5cf09b["globalAlpha"] =
            _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x307a6a),
          _0x5cf09b["drawImage"](
            _0x3e814f,
            _0x3cf994 + 0.5 * this["rad"] + _0x456e8b * -_0x4fe39f,
            _0x3c3e52 + 0.5 * this["rad"] + _0x22ce3e * -_0x6d43c3,
            _0x456e8b,
            _0x22ce3e,
          ));
        _0x5cf09b["restore"]();
      }
    }
  0.01 < this["frozenEffA"] &&
    this["flag_eff_frozen"] &&
    (_0x5cf09b["save"](),
    (_0x4dffda = 0x7),
    (_0x4dffda = (_0x2d5a16 % (0x3e8 * _0x4dffda)) / (0x3e8 * _0x4dffda)),
    _0x5cf09b["rotate"](0x2 * _0x4dffda * Math["PI"]),
    (_0x5cf09b["globalAlpha"] *= this["frozenEffA"]),
    (_0x2b2919 = 0.2 * this["rad"]),
    (_0x4dffda = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    (_0x307a6a =
      (0.5 + 0.07 * _0x2b2919) *
      Math["sin"](((0x2 * Math["PI"]) / 0x1) * _0x4dffda)),
    (_0x5cf09b["fillStyle"] = "white"),
    (_0x3e814f = 0.27 * this["rad"]),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      -_0x3e814f,
      -_0x3e814f,
      Math["max"](0x0, _0x2b2919 + _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      _0x3e814f,
      -_0x3e814f,
      Math["max"](0x0, _0x2b2919 - _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      _0x3e814f,
      _0x3e814f,
      Math["max"](0x0, _0x2b2919 + _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      -_0x3e814f,
      _0x3e814f,
      Math["max"](0x0, _0x2b2919 - _0x307a6a),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["restore"]());
  0.01 < this["frozenEffA"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] =
      0.3 * _0x5cf09b["globalAlpha"] * this["frozenEffA"]),
    _0x2da197(
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - this["outlineW"]),
      "white",
    ),
    _0x5cf09b["restore"]());
  0.01 < this["effA_healing"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] =
      0.3 * _0x5cf09b["globalAlpha"] * this["effA_healing"]),
    _0x2da197(
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - this["outlineW"]),
      "#ef24ed",
    ),
    _0x5cf09b["restore"]());
  this["effect_sweatPoisoned"]();
  0.01 < this["effA_hot"] &&
    (_0x5cf09b["save"](),
    (_0x307a6a = 0.3),
    (_0x2b2919 = 0.5 * (0x1 - _0x307a6a)),
    (_0x5cf09b["globalAlpha"] *=
      _0x307a6a +
      _0x2b2919 +
      _0x2b2919 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    _0x2da197(
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - this["outlineW"]),
      "rgba(249,\x20212,\x2077,\x200.3)",
    ),
    _0x5cf09b["restore"]());
  0.01 < this["effA_poison"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] =
      0.3 * _0x5cf09b["globalAlpha"] * this["effA_poison"]),
    (_0x307a6a = 0.3),
    (_0x2b2919 = 0.5 * (0x1 - _0x307a6a)),
    (_0x5cf09b["globalAlpha"] *=
      _0x307a6a +
      _0x2b2919 +
      _0x2b2919 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    _0x2da197(
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - this["outlineW"]),
      "#9FDA00",
    ),
    _0x5cf09b["restore"]());
  _0x307a6a = this["flag_eff_bleeding"] ? 0.8 : 0x0;
  this["effA_bleeding"] += 0.1 * (_0x307a6a - this["effA_bleeding"]);
  0.01 < this["effA_bleeding"] &&
    (_0x5cf09b["save"](),
    (_0x307a6a = 0.3),
    (_0x2b2919 = 0.3 * (0x1 - _0x307a6a)),
    (_0x5cf09b["globalAlpha"] *=
      _0x307a6a +
      _0x2b2919 +
      _0x2b2919 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_bleeding"]),
    _0x2da197(0x0, 0x0, this["rad"] + -2.6 * this["effA_bleeding"], "red"),
    _0x5cf09b["restore"]());
  _0x307a6a = this["flag_eff_slimed"] ? 0.8 : 0x0;
  this["effA_slimed"] += 0.1 * (_0x307a6a - this["effA_slimed"]);
  0.01 < this["effA_slimed"] &&
    (_0x5cf09b["save"](),
    (_0x307a6a = 0.3),
    (_0x2b2919 = 0.3 * (0x1 - _0x307a6a)),
    (_0x5cf09b["globalAlpha"] *=
      _0x307a6a +
      _0x2b2919 +
      _0x2b2919 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_slimed"]),
    _0x2da197(0x0, 0x0, this["rad"] + -2.6 * this["effA_slimed"], "grey"),
    _0x5cf09b["restore"]());
  _0x307a6a = this["flag_eff_stunk"] ? 0.8 : 0x0;
  this["effA_stunk"] += 0.1 * (_0x307a6a - this["effA_stunk"]);
  0.01 < this["effA_stunk"] &&
    (_0x5cf09b["save"](),
    (_0x307a6a = 0.3),
    (_0x2b2919 = 0.3 * (0x1 - _0x307a6a)),
    (_0x5cf09b["globalAlpha"] *=
      _0x307a6a +
      _0x2b2919 +
      _0x2b2919 *
        Math["sin"](
          ((0x2 * Math["PI"]) / 1.2) *
            ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
        )),
    (_0x5cf09b["globalAlpha"] *= this["effA_stunk"]),
    _0x2da197(0x0, 0x0, this["rad"] + -2.6 * this["effA_stunk"], "brown"),
    _0x5cf09b["restore"]());
  this["animalType"] == a_giantSpider &&
    this["flag_usingAbility"] &&
    ((_0x307a6a = 0x1 * Math["sin"](((0x2 * Math["PI"]) / 0.75) * _0x4dffda)),
    (_0x4dffda = _0x5cf09b["globalAlpha"]),
    (_0x5cf09b["globalAlpha"] *= 0.8 - 0.2 * _0x307a6a),
    _0x2da197(
      0.15 * this["rad"],
      1.27 * -this["rad"],
      this["rad"] * (0.1 + 0.05 * _0x307a6a),
      "#efefef",
    ),
    _0x2da197(
      0.15 * -this["rad"],
      1.27 * -this["rad"],
      this["rad"] * (0.1 - 0.05 * _0x307a6a),
      "#efefef",
    ),
    (_0x5cf09b["globalAlpha"] = _0x4dffda));
  _0x307a6a = this["flag_webStuck"] ? 0x1 : 0x0;
  this["effA_webStuck"] += 0.02 * (_0x307a6a - this["effA_webStuck"]);
  if (0.01 < this["effA_webStuck"]) {
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] =
      0.9 * _0x5cf09b["globalAlpha"] * this["effA_webStuck"];
    if ((_0x2b2919 = _0x16cb24("img/spiderWeb_stuck.png")))
      ((_0x4dffda = 1.3 * this["rad"]),
        _0x5cf09b["rotate"](this["angle"]),
        _0x5cf09b["drawImage"](
          _0x2b2919,
          -_0x4dffda,
          -_0x4dffda,
          0x2 * _0x4dffda,
          0x2 * _0x4dffda,
        ));
    _0x5cf09b["restore"]();
  }
  _0x307a6a = this["flag_constricted"] ? 0x1 : 0x0;
  this["effA_constricted"] += 0.04 * (_0x307a6a - this["effA_constricted"]);
  if (0.01 < this["effA_constricted"]) {
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] =
      0.9 * _0x5cf09b["globalAlpha"] * this["effA_constricted"];
    if ((_0x2b2919 = _0x16cb24("img/constrict.png")))
      ((_0x4dffda = 1.3 * this["rad"]),
        _0x5cf09b["rotate"](-this["angle"]),
        _0x5cf09b["drawImage"](
          _0x2b2919,
          -_0x4dffda,
          -_0x4dffda,
          0x2 * _0x4dffda,
          0x2 * _0x4dffda,
        ));
    _0x5cf09b["restore"]();
  }
};
_0x26202f["prototype"]["getSpeciesPath"] = function (_0x4d1508) {
  return _0x4d1508 + "/" + this["animalSpecies"];
};
_0x26202f["prototype"]["getWing"] = function (_0x2fac35, _0x159570, _0x184b6c) {
  return (
    "skins/" +
    (_0x184b6c ? this["getSpeciesPath"](_0x2fac35) + "/" : _0x2fac35 + "/") +
    (_0x2fac35 + "_wing" + _0x159570 + ".png")
  );
};
_0x26202f["prototype"]["getHead"] = function (_0x8b70f, _0x4ec1b1) {
  return (
    "skins/" +
    (_0x4ec1b1 ? this["getSpeciesPath"](_0x8b70f) + "/" : _0x8b70f + "/") +
    (_0x8b70f + "_head.png")
  );
};
_0x26202f["prototype"]["getSkinName"] = function () {
  var _0xa1cad0 = this["skinImgName"];
  switch (this["animalType"]) {
    case a_pufferFish:
    case a_muskox:
    case a_swordfish:
    case a_turtle:
    case a_crab:
    case a_snail:
    case a_cobra:
    case a_boaConstrictor:
    case a_hedgehog:
      this["flag_usingAbility"] && (_0xa1cad0 = "" + _0xa1cad0 + "2");
      break;
    case a_tiger:
      ((this["z"] *= 0x2),
        this["flag_usingAbility"] &&
          0x4 == this["specType"] &&
          (_0xa1cad0 += "2"));
  }
  return _0xa1cad0;
};
_0x26202f["prototype"]["onAnimalSpeciesSet"] = function () {};
_0x26202f["prototype"]["setObjTypes"] = function (_0x4a119f, _0x527107) {
  this["oType"] = _0x4a119f;
  this["animalType"] = _0x527107;
};
_0x26202f["prototype"]["readCustomData_onNewlyVisible"] = function (_0x19387d) {
  _0x26202f["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x19387d,
  );
  var _0x239d1d = _0x19387d["readString"]();
  this["animalSpecies"] = _0x19387d["readUInt8"]();
  this["animalSubSpecies"] = _0x19387d["readUInt8"]();
  this["onAnimalSpeciesSet"]();
  _0x5b6c49 == _0x53a299 && (this["teamID"] = _0x19387d["readUInt8"]());
  this["setNick"](_0x239d1d ? _0x239d1d : "mope.io");
};
_0x26202f["prototype"]["readCustomData_onUpdate"] = function (_0xe86a7e) {
  _0x26202f["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0xe86a7e,
  );
  this["specType"] = _0xe86a7e["readUInt8"]();
  this["specType2"] = _0xe86a7e["readUInt8"]();
  var _0x284b6b = 0x2 * _0xe86a7e["readUInt8"](),
    _0x284b6b = _0x52a3b5(_0x284b6b - 0x5a);
  this["angleDelta"] = _0x3a8f7a(this["angle"], _0x284b6b);
  this["oAngle"] = this["angle"];
  this.nAngle = _0x284b6b;
  this["firstPosUpd"] &&
    ((this["oAngle"] = this["angle"] = _0x284b6b), (this["angleDelta"] = 0x0));
  _0x284b6b = _0xe86a7e["readBitGroup"]();
  this["curBiome"] = _0x284b6b["getIntWithXBits"](0x3);
  this["flag_lowWat"] = _0x284b6b["getBool"]();
  this["flag_inHomeBiome"] = _0x284b6b["getBool"]();
  this["flag_underWater"] = _0x284b6b["getBool"]();
  this["flag_eff_invincible"] = _0x284b6b["getBool"]();
  this["flag_usingAbility"] = _0x284b6b["getBool"]();
  this["flag_tailBitten"] = _0x284b6b["getBool"]();
  this["flag_eff_stunned"] = _0x284b6b["getBool"]();
  this["flag_iceSliding"] = _0x284b6b["getBool"]();
  this["flag_eff_frozen"] = _0x284b6b["getBool"]();
  this["flag_eff_onFire"] = _0x284b6b["getBool"]();
  this["flag_eff_healing"] = _0x284b6b["getBool"]();
  this["flag_eff_poison"] = _0x284b6b["getBool"]();
  this["flag_constricted"] = _0x284b6b["getBool"]();
  this["flag_webStuck"] = _0x284b6b["getBool"]();
  this["flag_stealth"] = _0x284b6b["getBool"]();
  this["flag_eff_bleeding"] = _0x284b6b["getBool"]();
  this["flag_flying"] = _0x284b6b["getBool"]();
  this["flag_isGrabbed"] = _0x284b6b["getBool"]();
  this["flag_eff_aniInClaws"] = _0x284b6b["getBool"]();
  this["flag_eff_stunk"] = _0x284b6b["getBool"]();
  this["flag_cold"] = _0x284b6b["getBool"]();
  this["flag_inWater"] = _0x284b6b["getBool"]();
  this["flag_inLava"] = _0x284b6b["getBool"]();
  this["flag_canClimbHill"] = _0x284b6b["getBool"]();
  this["flag_isDevMode"] = _0x284b6b["getBool"]();
  this["flag_eff_slimed"] = _0x284b6b["getBool"]();
  this["flag_eff_wobbling"] = _0x284b6b["getBool"]();
  this["flag_eff_hot"] = _0x284b6b["getBool"]();
  this["flag_eff_sweatPoisoned"] = _0x284b6b["getBool"]();
  this["flag_eff_shivering"] = _0x284b6b["getBool"]();
  this["flag_inHidingHole"] = _0x284b6b["getBool"]();
  this["flag_eff_grabbedByFlytrap"] = _0x284b6b["getBool"]();
  this["flag_eff_aloeveraHealing"] = _0x284b6b["getBool"]();
  this["flag_eff_tossedInAir"] = _0x284b6b["getBool"]();
  this["flag_eff_isOnSpiderWeb"] = _0x284b6b["getBool"]();
  this["flag_can1v1"] = _0x284b6b["getBool"]();
  this["flag_isInArena"] = _0x284b6b["getBool"]();
  this["wins1v1"] = _0xe86a7e["readUInt8"]();
  this["playerNum"] = _0xe86a7e["readUInt8"]();
  _0x253b0c && this["flag_can1v1"]
    ? (this["nickTXT"]["setText"](
        this["nickName"] + ("\x0a(wins:" + this["wins1v1"] + ")"),
      ),
      (this["winsAddedInNick"] = !0x0))
    : this["winsAddedInNick"] &&
      ((this["winsAddedInNick"] = !0x1),
      this["nickTXT"]["setText"](this["nickName"]));
};
_0x26202f["prototype"]["winsAddedInNick"] = !0x1;
function _0x26202f(_0x16cfd6, _0x5d0010) {
  _0x26202f["superClass"]["call"](this, cNum_rightClick);
  this["animalType"] = _0x5d0010;
}
_0x26202f["prototype"]["getAbilityInfo"] = function (_0x43ed81) {
  return infoForAbilityT(_0x43ed81);
};
window["Animal"] = _0x26202f;
_0x30ffd8["setCustomClassForGameObjType"](_0x26202f, cNum_rightClick);
_0x589c0f = _0x297890;
_0x55ad75["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x55ad75["prototype"]["constructor"] = _0x55ad75;
_0x55ad75["superClass"] = _0x589c0f;
_0x55ad75["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ea;
};
_0x55ad75["prototype"]["readCustomData_onUpdate"] = function (_0x33601f) {
  this["webTransparency"] = this["specType"] = _0x33601f["readUInt8"]();
  this["drawEffectScale_Slow"] = 0x1 == _0x33601f["readUInt8"]();
};
_0x55ad75["prototype"]["readCustomData_onNewlyVisible"] = function (_0x1dc72a) {
  this["webTransparency"] = this["specType"] = _0x1dc72a["readUInt8"]();
};
_0x55ad75["prototype"]["customDraw"] = function (_0xb427c0) {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] =
    (this["specType"] / 0x64) * _0x5cf09b["globalAlpha"] * 0.9;
  if ((_0xb427c0 = _0x16cb24("img/spiderWeb.png"))) {
    var _0x2ccff6 = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0xb427c0,
      -_0x2ccff6,
      -_0x2ccff6,
      0x2 * _0x2ccff6,
      0x2 * _0x2ccff6,
    );
  }
  _0x5cf09b["restore"]();
};
function _0x55ad75() {
  _0x55ad75["superClass"]["call"](this, o_spiderWeb);
  this["webTransparency"] = 0x0;
  this["drawEffectScale_Slow"] = this["doesDrawEffectScale"] = !0x0;
}
window["SpiderWeb"] = _0x55ad75;
_0x30ffd8["setCustomClassForGameObjType"](_0x55ad75, o_spiderWeb);
_0x589c0f = _0x26202f;
_0x5eecad["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5eecad["prototype"]["constructor"] = _0x5eecad;
_0x5eecad["superClass"] = _0x589c0f;
_0x5eecad["prototype"]["readCustomData_onNewlyVisible"] = function (_0x44dd0f) {
  _0x5eecad["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x44dd0f,
  );
};
_0x5eecad["prototype"]["readCustomData_onUpdate"] = function (_0x4f5a8b) {
  _0x5eecad["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x4f5a8b,
  );
  if (this["flag_usingAbility"]) {
    var _0x374990 = 0x0 < _0x4f5a8b["readUInt8"]();
    _0x4f5a8b = _0x4f5a8b["readUInt16"]();
    if (
      this["octoIsAnimal"] != _0x374990 ||
      this["octoDisguiseObjT"] != _0x4f5a8b ||
      null == this["octoDrawObj"]
    ) {
      var _0x3ba46d = _0x374990 ? _0x4f5a8b : null,
        _0x3b6a60 = _0x30ffd8["createGameObjOfOType"](
          _0x374990 ? cNum_rightClick : _0x4f5a8b,
          _0x3ba46d,
        );
      _0x374990 && (_0x3b6a60["animalType"] = _0x3ba46d);
      _0x3b6a60["oRad"] = this["oRad"];
      _0x3b6a60["nRad"] = this["nRad"];
      _0x3b6a60["curBiome"] = this["curBiome"];
      this["octoDrawObj"] = _0x3b6a60;
    }
    this["octoIsAnimal"] = _0x374990;
    this["octoDisguiseObjT"] = _0x4f5a8b;
  }
};
_0x5eecad["prototype"]["drawUnderSkinImgOutline"] = function () {
  _0x5eecad["superClass"]["prototype"]["drawUnderSkinImgOutline"]["call"](this);
};
_0x5eecad["prototype"]["drawUnderSkinImg"] = function () {
  _0x5eecad["superClass"]["prototype"]["drawUnderSkinImg"]["call"](this);
};
_0x5eecad["prototype"]["drawOnTopOfSkinImg"] = function () {
  _0x5eecad["superClass"]["prototype"]["drawOnTopOfSkinImg"]["call"](this);
  this["flag_usingAbility"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = 0x1 - this["underwaterA"]),
    (this["octoDrawObj"]["nRad"] =
      this["octoDisguiseObjT"] == o_bigMushroom
        ? 0x19
        : this["octoDisguiseObjT"] == o_plankton
          ? 0x11
          : this["octoDisguiseObjT"] == o_healingStone
            ? 0xf
            : this["rad"]),
    this["octoDisguiseObjT"] == cNum_SBupgrade &&
      console["log"]("Octo is hill now!"),
    this["octoDrawObj"]["draw"](),
    _0x5cf09b["restore"]());
};
_0x5eecad["prototype"]["drawWhenUnderwater"] = function () {
  _0x5eecad["superClass"]["prototype"]["drawWhenUnderwater"]["call"](this);
};
_0x5eecad["prototype"]["octoDisguiseObjT"] = 0x0;
_0x5eecad["prototype"]["octoIsAnimal"] = !0x1;
_0x5eecad["prototype"]["drawHealthBar"] = function () {
  if (this["flag_usingAbility"])
    if (this["octoIsAnimal"])
      (_0x5eecad["superClass"]["prototype"]["drawNickName"]["call"](this, 0x1),
        (this["octoDrawObj"]["curBiome"] = this["curBiome"]),
        (this["hpPer_n"] = 0x2),
        (this["hpPer"] = 0x19),
        (this["hpBarA"] = 0x1));
    else return;
  _0x5cf09b["save"]();
  this["hpBarA"] +=
    0.04 * ((_0x2d5a16 < this["hpBarTimeoutT"] ? 0x1 : 0x0) - this["hpBarA"]);
  if (0.001 < this["hpBarA"]) {
    this["hpPer"] += 0.1 * (this["hpPer_n"] - this["hpPer"]);
    var _0x4a1dbb = Math["max"](0x1, this["rad"] / 0x19),
      _0x286e3f = 0x14 * _0x4a1dbb,
      _0x25aa9a = 0x5 * _0x4a1dbb,
      _0x4a1dbb = -this["rad"] - 0xa * _0x4a1dbb;
    _0x5cf09b["globalAlpha"] *= this["hpBarA"];
    _0x5cf09b["fillStyle"] = "rgba(0,0,0,0.35)";
    _0x5cf09b["fillRect"](
      0x0 - _0x286e3f / 0x2,
      _0x4a1dbb - _0x25aa9a / 0x2,
      _0x286e3f,
      _0x25aa9a,
    );
    _0x5cf09b["fillStyle"] = "#16D729";
    var _0x531fc5 = (this["hpPer"] / 0x64) * _0x286e3f;
    this["flag_usingAbility"] &&
      this["octoIsAnimal"] &&
      (_0x531fc5 = 0.25 * _0x286e3f);
    _0x5cf09b["fillRect"](
      0x0 - _0x286e3f / 0x2,
      _0x4a1dbb - _0x25aa9a / 0x2,
      _0x531fc5,
      _0x25aa9a,
    );
  }
  _0x5cf09b["restore"]();
};
_0x5eecad["prototype"]["getSkinName"] = function () {
  return "octopus";
};
function _0x5eecad() {
  _0x5eecad["superClass"]["call"](this, cNum_rightClick);
}
window["Octopus"] = _0x5eecad;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x5eecad,
  cNum_rightClick,
  a_octopus,
);
_0x589c0f = _0x26202f;
_0x2b9b0a["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2b9b0a["prototype"]["constructor"] = _0x2b9b0a;
_0x2b9b0a["superClass"] = _0x589c0f;
_0x2b9b0a["prototype"]["animalInfo"] = function () {
  var _0x33147e = {},
    _0x43e75c = "";
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x33147e["aniName"] = "Bald Eagle";
      break;
    case 0x1:
      ((_0x33147e["aniName"] = "Golden Eagle"),
        (_0x43e75c = "(Can even pick predators!)"));
  }
  _0x33147e["aniCol"] = "#5b400d";
  _0x33147e["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x33147e["aniName"] +
    "!\nEagles can fly up other animals in the air! !\n" +
    _0x43e75c;
  _0x33147e["skinName"] =
    "eagle/" +
    this["animalSpecies"] +
    "/eagle" +
    (0x0 == this["specType"] ? "" : this["specType"]);
  return _0x33147e;
};
_0x2b9b0a["prototype"]["getHead"] = function (_0xa54255, _0x45629c) {
  var _0x511c92 =
    "skins/" +
    (_0x45629c ? this["getSpeciesPath"](_0xa54255) + "/" : _0xa54255 + "/");
  return (_0x511c92 +=
    _0xa54255 + "_head" + (0x1 == this["specType"] ? "2" : "") + ".png");
};
_0x2b9b0a["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x5a95e9 = 0x1f4 / 0x154;
    if (this["flag_flying"] && !this["flag_isGrabbed"]) {
      _0x5cf09b["save"]();
      var _0x1e3f50 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x1e3f50 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x1e3f50, 0.9, 0.3, 0x2),
        _0x5db60d = _0x16cb24(this["getWing"]("eagle", 0x1, !0x0));
      if (_0x5db60d) {
        _0x5cf09b["save"]();
        var _0x470f43 = -(-0.2 + _0x1e3f50) * _0x52a3b5(0x5a),
          _0x5f1f6d = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x470f43);
        var _0x470f43 = this["rad"],
          _0x54d439 = 1.24 * _0x5f1f6d,
          _0x5f1f6d = 2.5 * _0x5f1f6d;
        _0x5cf09b["drawImage"](
          _0x5db60d,
          0x0 + -0.2 * _0x54d439,
          _0x470f43 + -1.7 * _0x5f1f6d,
          _0x54d439,
          _0x5f1f6d,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x5db60d = _0x16cb24(this["getWing"]("eagle", 0x2, !0x0))))
        (_0x5cf09b["save"](),
          (_0x470f43 = -(-0.2 + _0x1e3f50) * _0x52a3b5(-0x5a)),
          (_0x5f1f6d = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x470f43),
          (_0x470f43 = this["rad"]),
          (_0x54d439 = 1.24 * _0x5f1f6d),
          (_0x5f1f6d *= 2.5),
          _0x5cf09b["drawImage"](
            _0x5db60d,
            0x0 + -0.8 * _0x54d439,
            _0x470f43 + -1.7 * _0x5f1f6d,
            _0x54d439,
            _0x5f1f6d,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (0x1 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x1e3f50 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x1e3f50 = _0x525408 ? 0x0 : _0x1e0ff5(_0x1e3f50, 0.7, 0.3, 0x2);
      if ((_0x5db60d = _0x16cb24(this["getWing"]("eagle", 0x1, !0x0))))
        (_0x5cf09b["save"](),
          (_0x470f43 = -(-0.2 + _0x1e3f50) * _0x52a3b5(0x2d)),
          (_0x5f1f6d = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0xf) + _0x470f43),
          (_0x470f43 = this["rad"]),
          (_0x54d439 = 1.6 * _0x5f1f6d),
          (_0x5f1f6d *= 2.2),
          _0x5cf09b["drawImage"](
            _0x5db60d,
            0x0 + -0x0 * _0x54d439,
            _0x470f43 + -1.5 * _0x5f1f6d,
            _0x54d439,
            _0x5f1f6d,
          ),
          _0x5cf09b["restore"]());
      if ((_0x5db60d = _0x16cb24(this["getWing"]("eagle", 0x2, !0x0))))
        (_0x5cf09b["save"](),
          (_0x470f43 = -(-0.2 + _0x1e3f50) * _0x52a3b5(-0x2d)),
          (_0x5f1f6d = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0xf) + _0x470f43),
          (_0x470f43 = this["rad"]),
          (_0x54d439 = 1.6 * _0x5f1f6d),
          (_0x5f1f6d *= 2.2),
          _0x5cf09b["drawImage"](
            _0x5db60d,
            0x0 + -0x1 * _0x54d439,
            _0x470f43 + -1.5 * _0x5f1f6d,
            _0x54d439,
            _0x5f1f6d,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x1e3f50 = _0x16cb24(this["getHead"]("eagle", !0x0))) &&
      (_0x5cf09b["save"](),
      (_0x5f1f6d = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x1e3f50,
        -_0x5f1f6d * _0x5a95e9,
        (-_0x5f1f6d + 0.1 * _0x5f1f6d) * _0x5a95e9,
        0x2 * _0x5f1f6d * _0x5a95e9,
        0x2 * _0x5f1f6d * _0x5a95e9,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x2b9b0a() {
  _0x2b9b0a["superClass"]["call"](this, cNum_rightClick);
}
window["Eagle"] = _0x2b9b0a;
_0x30ffd8["setCustomClassForGameObjType"](_0x2b9b0a, cNum_rightClick, a_eagle);
_0x589c0f = _0x26202f;
_0x1f06b6["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1f06b6["prototype"]["constructor"] = _0x1f06b6;
_0x1f06b6["superClass"] = _0x589c0f;
_0x1f06b6["prototype"]["getSkinName"] = function () {
  return "ostrich/ostrich";
};
function _0x1f06b6() {
  _0x1f06b6["superClass"]["call"](this, cNum_rightClick);
}
window["Ostrich"] = _0x1f06b6;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1f06b6,
  cNum_rightClick,
  a_ostrich,
);
_0x589c0f = _0x26202f;
_0x15054c["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x15054c["prototype"]["constructor"] = _0x15054c;
_0x15054c["superClass"] = _0x589c0f;
_0x15054c["prototype"]["getSkinName"] = function () {
  return "ostrich/ostrich-baby";
};
_0x15054c["prototype"]["isEdibleOutlined"] = function () {
  if (this["mommyID"] == joystickDirArrowAngle) return !0x1;
  var _0xe6446b = _0x521331[joystickDirArrowAngle];
  return _0xe6446b &&
    ((_0xe6446b = _0xe6446b["animalType"]),
    _0xe6446b == a_hippo ||
      _0xe6446b == a_boaConstrictor ||
      _0xe6446b == a_killerWhale)
    ? !0x1
    : _0x15054c["superClass"]["prototype"]["isEdibleOutlined"]["call"](this);
};
_0x15054c["prototype"]["readCustomData_onNewlyVisible"] = function (_0x5571f9) {
  _0x15054c["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x5571f9,
  );
  this["mommyID"] = _0x5571f9["readUInt32"]();
};
function _0x15054c() {
  _0x15054c["superClass"]["call"](this, cNum_rightClick);
}
window["OstrichBaby"] = _0x15054c;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x15054c,
  cNum_rightClick,
  a_ostrichBaby,
);
_0x589c0f = _0x26202f;
_0x86ec93["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x86ec93["prototype"]["constructor"] = _0x86ec93;
_0x86ec93["superClass"] = _0x589c0f;
_0x86ec93["prototype"]["getSkinName"] = function () {
  return (
    "falcon/falcon" +
    (0x0 == this["specType"] || void 0x0 == this["specType"]
      ? ""
      : this["specType"])
  );
};
_0x86ec93["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x3a7b60 = 0x1f4 / 0x154;
    if (
      this["flag_flying"] &&
      !this["flag_isGrabbed"] &&
      0x1 == this["specType"]
    ) {
      _0x5cf09b["save"]();
      var _0x5ca097 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x392197 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x5ca097, 0.7, 0.4, 0x2),
        _0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x1, !0x1));
      if (_0x4f027c) {
        _0x5cf09b["save"]();
        var _0x580956 = -(-0.2 + _0x392197) * _0x52a3b5(0x50),
          _0x5ca097 = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x19) + _0x580956);
        var _0x580956 = this["rad"],
          _0x36b937 = 1.3 * _0x5ca097,
          _0x5ca097 = 2.5 * _0x5ca097;
        _0x5cf09b["drawImage"](
          _0x4f027c,
          0x0 + -0x0 * _0x36b937,
          _0x580956 + -1.5 * _0x5ca097,
          _0x36b937,
          _0x5ca097,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x580956 = -(-0.2 + _0x392197) * _0x52a3b5(-0x50)),
          (_0x5ca097 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x19) + _0x580956),
          (_0x580956 = this["rad"]),
          (_0x36b937 = 1.3 * _0x5ca097),
          (_0x5ca097 *= 2.5),
          _0x5cf09b["drawImage"](
            _0x4f027c,
            0x0 + -0x1 * _0x36b937,
            _0x580956 + -1.5 * _0x5ca097,
            _0x36b937,
            _0x5ca097,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (this["flag_flying"] && 0x2 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x5ca097 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x525408 || _0x1e0ff5(_0x5ca097, 0.7, 0.3, 0x2);
      if ((_0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x1, !0x1))))
        (_0x5cf09b["save"](),
          (_0x580956 = 0.2 * _0x52a3b5(0x19)),
          (_0x5ca097 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x580956),
          (_0x580956 = this["rad"]),
          (_0x36b937 = 1.4 * _0x5ca097),
          (_0x5ca097 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x4f027c,
            0x0 + -0x0 * _0x36b937,
            _0x580956 + -1.5 * _0x5ca097,
            _0x36b937,
            _0x5ca097,
          ),
          _0x5cf09b["restore"]());
      if ((_0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x580956 = 0.2 * _0x52a3b5(-0x19)),
          (_0x5ca097 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x580956),
          (_0x580956 = this["rad"]),
          (_0x36b937 = 1.4 * _0x5ca097),
          (_0x5ca097 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x4f027c,
            0x0 + -0x1 * _0x36b937,
            _0x580956 + -1.5 * _0x5ca097,
            _0x36b937,
            _0x5ca097,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (this["flag_flying"] && 0x3 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x5ca097 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x392197 = _0x525408 ? 0x0 : _0x1e0ff5(_0x5ca097, 0.5, 0.4, 0x2);
      if ((_0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x1, !0x1))))
        (_0x5cf09b["save"](),
          (_0x580956 = -(-0.2 + _0x392197) * _0x52a3b5(0x2d)),
          (_0x5ca097 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0xf) + _0x580956),
          (_0x580956 = this["rad"]),
          (_0x36b937 = 0x2 * _0x5ca097),
          (_0x5ca097 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x4f027c,
            0x0 + -0x0 * _0x36b937,
            _0x580956 + -1.5 * _0x5ca097,
            _0x36b937,
            _0x5ca097,
          ),
          _0x5cf09b["restore"]());
      if ((_0x4f027c = _0x16cb24(this["getWing"]("falcon", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x580956 = -(-0.2 + _0x392197) * _0x52a3b5(-0x2d)),
          (_0x5ca097 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0xf) + _0x580956),
          (_0x580956 = this["rad"]),
          (_0x36b937 = 0x2 * _0x5ca097),
          (_0x5ca097 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x4f027c,
            0x0 + -0x1 * _0x36b937,
            _0x580956 + -1.5 * _0x5ca097,
            _0x36b937,
            _0x5ca097,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x392197 = _0x16cb24(this["getHead"]("falcon", !0x1))) &&
      (_0x5cf09b["save"](),
      (_0x5ca097 = this["rad"] * (0x3 == this["specType"] ? 1.2 : 0x1)),
      (_0x4f027c = 0.2 * _0x5ca097),
      0x3 == this["specType"] && (_0x4f027c = -0.15 * _0x5ca097),
      _0x5cf09b["drawImage"](
        _0x392197,
        -_0x5ca097 * _0x3a7b60,
        (-_0x5ca097 + _0x4f027c) * _0x3a7b60,
        0x2 * _0x5ca097 * _0x3a7b60,
        0x2 * _0x5ca097 * _0x3a7b60,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x86ec93() {
  _0x86ec93["superClass"]["call"](this, cNum_rightClick);
}
window["Falcon"] = _0x86ec93;
_0x30ffd8["setCustomClassForGameObjType"](_0x86ec93, cNum_rightClick, a_falcon);
_0x589c0f = _0x26202f;
_0x398958["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x398958["prototype"]["constructor"] = _0x398958;
_0x398958["superClass"] = _0x589c0f;
_0x398958["prototype"]["getSkinName"] = function () {
  return (
    "snowyowl/snowyowl" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x398958["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x13c1a6 = 0x1f4 / 0x154;
    if (
      this["flag_flying"] &&
      !this["flag_isGrabbed"] &&
      0x1 == this["specType"]
    ) {
      _0x5cf09b["save"]();
      var _0x2949a8 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x2949a8 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x2949a8, 0.7, 0.4, 0x2),
        _0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x1, !0x1));
      if (_0x1f2169) {
        _0x5cf09b["save"]();
        var _0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(0x50),
          _0x4ce215 = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x19) + _0x58f0bf);
        var _0x58f0bf = this["rad"],
          _0x119bff = 1.3 * _0x4ce215,
          _0x4ce215 = 2.5 * _0x4ce215;
        _0x5cf09b["drawImage"](
          _0x1f2169,
          0x0 + -0x0 * _0x119bff,
          _0x58f0bf + -1.5 * _0x4ce215,
          _0x119bff,
          _0x4ce215,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(-0x50)),
          (_0x4ce215 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x19) + _0x58f0bf),
          (_0x58f0bf = this["rad"]),
          (_0x119bff = 1.3 * _0x4ce215),
          (_0x4ce215 *= 2.5),
          _0x5cf09b["drawImage"](
            _0x1f2169,
            0x0 + -0x1 * _0x119bff,
            _0x58f0bf + -1.5 * _0x4ce215,
            _0x119bff,
            _0x4ce215,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (this["flag_flying"] && 0x2 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x2949a8 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x2949a8 = _0x525408 ? 0x0 : _0x1e0ff5(_0x2949a8, 0.7, 0.3, 0x2);
      if ((_0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x1, !0x1))))
        (_0x5cf09b["save"](),
          (_0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(0x2d)),
          (_0x4ce215 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0xf) + _0x58f0bf),
          (_0x58f0bf = this["rad"]),
          (_0x119bff = 1.4 * _0x4ce215),
          (_0x4ce215 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x1f2169,
            0x0 + -0x0 * _0x119bff,
            _0x58f0bf + -1.5 * _0x4ce215,
            _0x119bff,
            _0x4ce215,
          ),
          _0x5cf09b["restore"]());
      if ((_0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(-0x2d)),
          (_0x4ce215 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0xf) + _0x58f0bf),
          (_0x58f0bf = this["rad"]),
          (_0x119bff = 1.4 * _0x4ce215),
          (_0x4ce215 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x1f2169,
            0x0 + -0x1 * _0x119bff,
            _0x58f0bf + -1.5 * _0x4ce215,
            _0x119bff,
            _0x4ce215,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (this["flag_flying"] && 0x3 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x2949a8 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x2949a8 = _0x525408 ? 0x0 : _0x1e0ff5(_0x2949a8, 0.5, 0.5, 0x2);
      if ((_0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x1, !0x1))))
        (_0x5cf09b["save"](),
          (_0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(0x2d)),
          (_0x4ce215 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0x19) + _0x58f0bf),
          (_0x58f0bf = this["rad"]),
          (_0x119bff = 1.4 * _0x4ce215),
          (_0x4ce215 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x1f2169,
            0x0 + -0x0 * _0x119bff,
            _0x58f0bf + -1.5 * _0x4ce215,
            _0x119bff,
            _0x4ce215,
          ),
          _0x5cf09b["restore"]());
      if ((_0x1f2169 = _0x16cb24(this["getWing"]("snowyowl", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x58f0bf = -(-0.2 + _0x2949a8) * _0x52a3b5(-0x2d)),
          (_0x4ce215 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x19) + _0x58f0bf),
          (_0x58f0bf = this["rad"]),
          (_0x119bff = 1.4 * _0x4ce215),
          (_0x4ce215 *= 2.2),
          _0x5cf09b["drawImage"](
            _0x1f2169,
            0x0 + -0x1 * _0x119bff,
            _0x58f0bf + -1.5 * _0x4ce215,
            _0x119bff,
            _0x4ce215,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x2949a8 = _0x16cb24(this["getHead"]("snowyowl", !0x1))) &&
      (_0x5cf09b["save"](),
      (_0x4ce215 = 0.8 * this["rad"]),
      _0x5cf09b["drawImage"](
        _0x2949a8,
        -_0x4ce215 * _0x13c1a6,
        (-_0x4ce215 + 0.1 * _0x4ce215) * _0x13c1a6,
        0x2 * _0x4ce215 * _0x13c1a6,
        0x2 * _0x4ce215 * _0x13c1a6,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x398958() {
  _0x398958["superClass"]["call"](this, cNum_rightClick);
}
window["SnowyOwl"] = _0x398958;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x398958,
  cNum_rightClick,
  a_snowyOwl,
);
_0x589c0f = _0x26202f;
_0x4e69b6["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4e69b6["prototype"]["constructor"] = _0x4e69b6;
_0x4e69b6["superClass"] = _0x589c0f;
_0x4e69b6["prototype"]["getSkinName"] = function () {
  return "pelican/pelican" + (0x0 == this["specType"] ? "" : this["specType"]);
};
_0x4e69b6["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0xa4f31 = 0x1f4 / 0x154,
      _0x14e62e;
    if (this["flag_flying"]) {
      _0x5cf09b["save"]();
      _0x14e62e = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      var _0x45c629 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x14e62e, 0.9, 0.3, 0x2),
        _0x296dd0 = _0x16cb24(this["getWing"]("pelican", 0x1, !0x1));
      if (_0x296dd0) {
        _0x5cf09b["save"]();
        var _0x4b7215 = -(-0.2 + _0x45c629) * _0x52a3b5(0x5a);
        _0x14e62e = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x4b7215);
        var _0x4b7215 = this["rad"],
          _0xc4d834 = 1.2 * _0x14e62e;
        _0x14e62e *= 2.3;
        _0x5cf09b["drawImage"](
          _0x296dd0,
          0x0 + -0x0 * _0xc4d834,
          _0x4b7215 + -1.7 * _0x14e62e,
          _0xc4d834,
          _0x14e62e,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x296dd0 = _0x16cb24(this["getWing"]("pelican", 0x2, !0x1))))
        (_0x5cf09b["save"](),
          (_0x4b7215 = -(-0.2 + _0x45c629) * _0x52a3b5(-0x5a)),
          (_0x14e62e = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x4b7215),
          (_0x4b7215 = this["rad"]),
          (_0xc4d834 = 1.2 * _0x14e62e),
          (_0x14e62e *= 2.3),
          _0x5cf09b["drawImage"](
            _0x296dd0,
            0x0 + -0x1 * _0xc4d834,
            _0x4b7215 + -1.7 * _0x14e62e,
            _0xc4d834,
            _0x14e62e,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    } else if (0x1 == this["specType"]) {
      _0x5cf09b["save"]();
      _0x14e62e = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
      _0x45c629 = _0x525408 ? 0x0 : _0x1e0ff5(_0x14e62e, 0.9, 0.3, 0x2);
      if ((_0x296dd0 = _0x16cb24(this["getWing"]("pelican", 0xb, !0x1))))
        (_0x5cf09b["save"](),
          (_0x4b7215 = -(-0.2 + _0x45c629) * _0x52a3b5(0x2d)),
          (_0x14e62e = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x4b7215),
          (_0x4b7215 = this["rad"]),
          (_0xc4d834 = 1.4 * _0x14e62e),
          (_0x14e62e *= 2.2),
          _0x5cf09b["drawImage"](
            _0x296dd0,
            0x0 + -0x0 * _0xc4d834,
            _0x4b7215 + -1.7 * _0x14e62e,
            _0xc4d834,
            _0x14e62e,
          ),
          _0x5cf09b["restore"]());
      if ((_0x296dd0 = _0x16cb24(this["getWing"]("pelican", 0x15, !0x1))))
        (_0x5cf09b["save"](),
          (_0x4b7215 = -(-0.2 + _0x45c629) * _0x52a3b5(-0x2d)),
          (_0x14e62e = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x4b7215),
          (_0x4b7215 = this["rad"]),
          (_0xc4d834 = 1.4 * _0x14e62e),
          (_0x14e62e *= 2.2),
          _0x5cf09b["drawImage"](
            _0x296dd0,
            0x0 + -0x1 * _0xc4d834,
            _0x4b7215 + -1.7 * _0x14e62e,
            _0xc4d834,
            _0x14e62e,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      !this["flag_isGrabbed"] &&
      (0x2 == this["specType"] &&
        (_0x296dd0 = _0x16cb24("skins/pelican/ability_pelican.png")) &&
        (_0x5cf09b["save"](),
        _0x5cf09b["rotate"](_0x52a3b5(0xb4)),
        (_0x14e62e = 0.3 * this["rad"]),
        (_0x45c629 = 0x1 * this["rad"]),
        _0x5cf09b["drawImage"](
          _0x296dd0,
          -_0x14e62e * _0xa4f31,
          -_0x14e62e - _0x45c629 * _0xa4f31,
          0x2 * _0x14e62e * _0xa4f31,
          0x2 * _0x14e62e * _0xa4f31,
        ),
        _0x5cf09b["restore"]()),
      (_0x296dd0 = _0x16cb24(this["getHead"]("pelican", !0x1)))) &&
      (_0x5cf09b["save"](),
      (_0x14e62e = 0x1 * this["rad"]),
      (_0x45c629 = 0.3 * -this["rad"]),
      _0x5cf09b["drawImage"](
        _0x296dd0,
        -_0x14e62e * _0xa4f31,
        -_0x14e62e + _0x45c629 * _0xa4f31,
        0x2 * _0x14e62e * _0xa4f31,
        0x2 * _0x14e62e * _0xa4f31,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x4e69b6() {
  _0x4e69b6["superClass"]["call"](this, cNum_rightClick);
}
window["Pelican"] = _0x4e69b6;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x4e69b6,
  cNum_rightClick,
  a_pelican,
);
_0x589c0f = _0x26202f;
_0x2a375a["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2a375a["prototype"]["constructor"] = _0x2a375a;
_0x2a375a["superClass"] = _0x589c0f;
_0x2a375a["prototype"]["updateZ"] = function () {
  this["z"] = 0x3eb + this["rad"];
};
_0x2a375a["prototype"]["getSkinName"] = function () {
  var _0x2df8d1 = "";
  this["flag_usingAbility"] && !this["flag_underWater"] && (_0x2df8d1 = "2");
  return "frog/frog" + _0x2df8d1;
};
_0x2a375a["prototype"]["drawUnderSkinImg"] = function () {
  if (this["flag_usingAbility"] && !this["flag_underWater"]) {
    var _0x1c49cc = this["rad"] - this["outlineW"],
      _0xfa2230 = 0x1f4 / 0x154,
      _0x5e0b11 = _0x16cb24("./skins/frog/frogLegs.png");
    _0x5e0b11 &&
      _0x5cf09b["drawImage"](
        _0x5e0b11,
        -_0x1c49cc * _0xfa2230,
        (-_0x1c49cc - _0x1c49cc) * _0xfa2230,
        0x2 * _0x1c49cc * _0xfa2230,
        0x2 * _0x1c49cc * _0xfa2230,
      );
  }
};
_0x2a375a["prototype"]["drawWhenUnderwater"] = function () {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.2;
  _0x5cf09b["scale"](0x1, 1.5);
  _0x2da197(0x0, 0x0, 0.5 * this["rad"], "#598b30");
  _0x2da197(0x0, -0.6 * this["rad"], 0.3 * this["rad"], "#64a034");
  _0x5cf09b["restore"]();
};
function _0x2a375a() {
  _0x2a375a["superClass"]["call"](this, cNum_rightClick);
}
window["Frog"] = _0x2a375a;
_0x30ffd8["setCustomClassForGameObjType"](_0x2a375a, cNum_rightClick, a_frog);
_0x4c36e0 = _0x254bdc;
_0x589c0f = _0x26202f;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x4c36e0["prototype"]["isAttacking"] = !0x1;
_0x4c36e0["prototype"]["getSkinName"] = function () {
  return (
    "duck/" + this["animalSpecies"] + "/duck" + (this["isAttacking"] ? "1" : "")
  );
};
_0x4c36e0["prototype"]["drawSkinCustomization"] = function () {
  var _0xf9ec64 = 0x1f4 / 0x154;
  if (this["isAttacking"] && 0x2 == this["animalSpecies"]) {
    _0x5cf09b["save"]();
    var _0xc0d14e = _0x1e0ff5(
        (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        0.5,
        0.3,
        0x2,
      ),
      _0x20878a = _0x16cb24("skins/duck/2/duck_wing1.png");
    if (_0x20878a) {
      _0x5cf09b["save"]();
      var _0x2a1074 = -(-0.2 + _0xc0d14e) * _0x52a3b5(0xf),
        _0x2544eb = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(0xf) + _0x2a1074);
      var _0x2a1074 = this["rad"],
        _0x159c15 = 1.4 * _0x2544eb,
        _0x2544eb = 2.2 * _0x2544eb;
      _0x5cf09b["drawImage"](
        _0x20878a,
        0x0 + -0x0 * _0x159c15,
        _0x2a1074 + -1.5 * _0x2544eb,
        _0x159c15,
        _0x2544eb,
      );
      _0x5cf09b["restore"]();
    }
    if ((_0x20878a = _0x16cb24("skins/duck/2/duck_wing2.png")))
      (_0x5cf09b["save"](),
        (_0x2a1074 = -(-0.2 + _0xc0d14e) * _0x52a3b5(-0xf)),
        (_0x2544eb = 0.8 * this["rad"]),
        _0x5cf09b["rotate"](_0x52a3b5(-0xf) + _0x2a1074),
        (_0x2a1074 = this["rad"]),
        (_0x159c15 = 1.4 * _0x2544eb),
        (_0x2544eb *= 2.2),
        _0x5cf09b["drawImage"](
          _0x20878a,
          0x0 + -0x1 * _0x159c15,
          _0x2a1074 + -1.5 * _0x2544eb,
          _0x159c15,
          _0x2544eb,
        ),
        _0x5cf09b["restore"]());
    if ((_0xc0d14e = _0x16cb24("skins/duck/2/head_duck.png")))
      (_0x5cf09b["save"](),
        (_0x2544eb = 0x1 * this["rad"]),
        _0x5cf09b["drawImage"](
          _0xc0d14e,
          -_0x2544eb * _0xf9ec64,
          -_0x2544eb + 0.1 * -this["rad"] * _0xf9ec64,
          0x2 * _0x2544eb * _0xf9ec64,
          0x2 * _0x2544eb * _0xf9ec64,
        ),
        _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
  }
};
_0x254bdc["prototype"]["readCustomData_onNewlyVisible"] = function (_0x50a8cd) {
  _0x254bdc["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x50a8cd,
  );
  this["isAttacking"] = _0x50a8cd["readUInt8"]();
};
_0x254bdc["prototype"]["readCustomData_onUpdate"] = function (_0x1e5a93) {
  _0x254bdc["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x1e5a93,
  );
  this["isAttacking"] = _0x1e5a93["readUInt8"]();
};
function _0x254bdc() {
  _0x589c0f["call"](this, cNum_rightClick);
}
window["Duck"] = _0x254bdc;
_0x30ffd8["setCustomClassForGameObjType"](_0x254bdc, cNum_rightClick, a_duck);
_0x589c0f = _0x26202f;
_0x1a3ddc["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1a3ddc["prototype"]["constructor"] = _0x1a3ddc;
_0x1a3ddc["superClass"] = _0x589c0f;
_0x1a3ddc["prototype"]["getSkinName"] = function () {
  return "duck/duckling";
};
function _0x1a3ddc() {
  _0x1a3ddc["superClass"]["call"](this, cNum_rightClick);
}
window["Duckling"] = _0x1a3ddc;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1a3ddc,
  cNum_rightClick,
  a_duckling,
);
_0x589c0f = _0x26202f;
_0x40c625["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x40c625["prototype"]["constructor"] = _0x40c625;
_0x40c625["superClass"] = _0x589c0f;
_0x40c625["prototype"]["updateZ"] = function () {
  this["z"] = 0x3eb + this["rad"];
};
_0x40c625["prototype"]["canUseTailslap"] = !0x1;
_0x40c625["prototype"]["tailState"] = 0x0;
_0x40c625["prototype"]["getSkinName"] = function () {
  return 0x1 == this["animalSpecies"]
    ? "blackdragon/" + this["animalSpecies"] + "/kingdragon_body"
    : "blackdragon/blackdragon";
};
_0x40c625["prototype"]["readCustomData_onNewlyVisible"] = function (_0x2c30e1) {
  _0x40c625["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x2c30e1,
  );
  this["readInfo"](_0x2c30e1);
};
_0x40c625["prototype"]["readInfo"] = function (_0x38ebfa) {
  this["lava"] = _0x38ebfa["readUInt8"]();
  0x1 == this["animalSpecies"] &&
    ((this["canUseTailslap"] = _0x38ebfa["readUInt8"]()),
    (this["tailState"] = _0x38ebfa["readUInt16"]() / 0x64));
};
_0x40c625["prototype"]["readCustomData_onUpdate"] = function (_0x3e338c) {
  _0x40c625["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x3e338c,
  );
  this["readInfo"](_0x3e338c);
};
_0x40c625["prototype"]["leftWingAnim"] = null;
_0x40c625["prototype"]["flapAngleDiff"] = 0x3;
_0x40c625["prototype"]["flapAngle"] = 0x3;
_0x40c625["prototype"]["flapF"] = 0.1;
_0x40c625["prototype"]["flapDur"] = 0x2;
_0x40c625["prototype"]["sF"] = 0.02;
_0x40c625["prototype"]["drawWings"] = function () {
  null == this["leftWingAnim"] &&
    ((this["leftWingAnim"] = new _0x26a788(
      this,
      this["flapDur"],
      _0x26a788["wave"],
    )),
    (this["leftWingAnim"]["keepLastFrame"] = !0x0),
    (this["leftWingAnim"]["loop"] = !0x0),
    (this["leftWingAnim"]["onFrameEntered"] = function (_0x271391) {
      this["forObj"]["frame1"] = _0x271391;
    }));
  null != this["leftWingAnim"] && this["leftWingAnim"]["run"]();
  var _0x1e9806 = this["rad"] - this["outlineW"],
    _0x2ad101 = this["frame1"] * this["sF"] * _0x1e9806,
    _0x248113 =
      -(-this["flapF"] + this["frame1"]) * _0x52a3b5(this["flapAngle"]),
    _0x23993a = 0x1f4 / 0x154,
    _0x43c871 = _0x16cb24("skins/blackdragon/1/left_wing.png"),
    _0x3478a6 = _0x16cb24("skins/blackdragon/1/right_wing.png");
  _0x43c871 &&
    _0x3478a6 &&
    (_0x5cf09b["save"](),
    _0x5cf09b["rotate"](_0x52a3b5(this["flapAngleDiff"]) + _0x248113),
    _0x5cf09b["drawImage"](
      _0x43c871,
      -_0x1e9806 * _0x23993a,
      -_0x1e9806 * _0x23993a + _0x2ad101,
      0x2 * _0x1e9806 * _0x23993a,
      0x2 * _0x1e9806 * _0x23993a + 1.5 * _0x2ad101,
    ),
    _0x5cf09b["restore"](),
    _0x5cf09b["save"](),
    _0x5cf09b["rotate"](-(_0x52a3b5(this["flapAngleDiff"]) + _0x248113)),
    _0x5cf09b["drawImage"](
      _0x3478a6,
      -_0x1e9806 * _0x23993a,
      -_0x1e9806 * _0x23993a + _0x2ad101,
      0x2 * _0x1e9806 * _0x23993a,
      0x2 * _0x1e9806 * _0x23993a + 1.5 * _0x2ad101,
    ),
    _0x5cf09b["restore"]());
  _0x43c871 = this["lava"];
  if (0x32 > _0x43c871) {
    var _0x43c871 = _0x43c871 / 0x32,
      _0x3478a6 = _0x16cb24("skins/blackdragon/1/left_wing1.png"),
      _0x368b71 = _0x16cb24("skins/blackdragon/1/right_wing2.png");
    _0x3478a6 &&
      _0x368b71 &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = 0x1 - _0x43c871),
      _0x5cf09b["save"](),
      _0x5cf09b["rotate"](_0x52a3b5(this["flapAngleDiff"]) + _0x248113),
      _0x5cf09b["drawImage"](
        _0x3478a6,
        -_0x1e9806 * _0x23993a,
        -_0x1e9806 * _0x23993a + _0x2ad101,
        0x2 * _0x1e9806 * _0x23993a,
        0x2 * _0x1e9806 * _0x23993a + 1.5 * _0x2ad101,
      ),
      _0x5cf09b["restore"](),
      _0x5cf09b["save"](),
      _0x5cf09b["rotate"](-(_0x52a3b5(this["flapAngleDiff"]) + _0x248113)),
      _0x5cf09b["drawImage"](
        _0x368b71,
        -_0x1e9806 * _0x23993a,
        -_0x1e9806 * _0x23993a + _0x2ad101,
        0x2 * _0x1e9806 * _0x23993a,
        0x2 * _0x1e9806 * _0x23993a + 1.5 * _0x2ad101,
      ),
      _0x5cf09b["restore"](),
      _0x5cf09b["restore"]());
  }
};
_0x40c625["prototype"]["drawSkinCustomization"] = function () {
  var _0x389bbd = 0x1f4 / 0x154;
  if (0x1 == this["animalSpecies"]) {
    var _0x322152 = _0x1e0ff5(
        (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        0x5,
        0x1,
        0x1,
      ),
      _0x11a654 = _0x16cb24("skins/blackdragon/1/nostrils.png");
    if (_0x11a654) {
      _0x5cf09b["save"]();
      _0x5cf09b["globalAlpha"] = Math["max"](0x0, _0x322152);
      var _0x12d6bc = this["rad"] - this["outlineW"];
      _0x5cf09b["drawImage"](
        _0x11a654,
        -_0x12d6bc * _0x389bbd,
        -_0x12d6bc * _0x389bbd,
        0x2 * _0x12d6bc * _0x389bbd,
        0x2 * _0x12d6bc * _0x389bbd,
      );
      _0x5cf09b["restore"]();
    }
    if (this["canUseTailslap"]) {
      if (
        (_0x11a654 = _0x16cb24(
          "skins/blackdragon/" + this["animalSpecies"] + "/bone2.png",
        ))
      )
        (_0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = Math["max"](0.3, _0x322152)),
          (_0x12d6bc = this["rad"] - this["outlineW"]),
          _0x5cf09b["drawImage"](
            _0x11a654,
            -_0x12d6bc * _0x389bbd,
            -_0x12d6bc * _0x389bbd,
            0x2 * _0x12d6bc * _0x389bbd,
            0x2 * _0x12d6bc * _0x389bbd,
          ),
          _0x5cf09b["restore"]());
    } else {
      if (
        (_0x322152 = _0x16cb24(
          "skins/blackdragon/" + this["animalSpecies"] + "/bone1.png",
        ))
      )
        (_0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] = 0x1),
          (_0x12d6bc = this["rad"] - this["outlineW"]),
          _0x5cf09b["drawImage"](
            _0x322152,
            -_0x12d6bc * _0x389bbd,
            -_0x12d6bc * _0x389bbd,
            0x2 * _0x12d6bc * _0x389bbd,
            0x2 * _0x12d6bc * _0x389bbd,
          ),
          _0x5cf09b["restore"]());
      _0x322152 = 0x0;
      0xb > this["tailState"] && 0x5 < this["tailState"]
        ? ((_0x12d6bc = this["tailState"] - 0x5),
          console["log"]("amt:\x20" + _0x12d6bc),
          (_0x322152 = _0x12d6bc / 0x6))
        : 0x3 >= this["tailState"] && (_0x322152 = this["tailState"] / 0x3);
      _0x11a654 = _0x16cb24(
        "skins/blackdragon/" + this["animalSpecies"] + "/bone3.png",
      );
      0xb > this["tailState"] &&
        _0x11a654 &&
        (_0x5cf09b["save"](),
        (_0x5cf09b["globalAlpha"] =
          0x5 < this["tailState"] ? 0x1 - _0x322152 : 0x1),
        (_0x12d6bc = this["rad"] - this["outlineW"]),
        _0x5cf09b["drawImage"](
          _0x11a654,
          -_0x12d6bc * _0x389bbd,
          -_0x12d6bc * _0x389bbd,
          0x2 * _0x12d6bc * _0x389bbd,
          0x2 * _0x12d6bc * _0x389bbd,
        ),
        _0x5cf09b["restore"]());
      _0x11a654 = _0x16cb24(
        "skins/blackdragon/" + this["animalSpecies"] + "/bone2.png",
      );
      0x3 > this["tailState"] &&
        _0x11a654 &&
        (_0x5cf09b["save"](),
        (_0x5cf09b["globalAlpha"] = 0x1 - _0x322152),
        (_0x12d6bc = this["rad"] - this["outlineW"]),
        _0x5cf09b["drawImage"](
          _0x11a654,
          -_0x12d6bc * _0x389bbd,
          -_0x12d6bc * _0x389bbd,
          0x2 * _0x12d6bc * _0x389bbd,
          0x2 * _0x12d6bc * _0x389bbd,
        ),
        _0x5cf09b["restore"]());
    }
    this["drawWings"]();
  } else if (
    ((_0x12d6bc = this["lava"]),
    0x32 > _0x12d6bc &&
      ((_0x12d6bc /= 0x32),
      (_0x11a654 = _0x16cb24("skins/blackdragon/wings.png"))))
  )
    (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = 0x1 - _0x12d6bc),
      (_0x12d6bc = this["rad"] - this["outlineW"]),
      _0x5cf09b["drawImage"](
        _0x11a654,
        -_0x12d6bc * _0x389bbd,
        -_0x12d6bc * _0x389bbd,
        0x2 * _0x12d6bc * _0x389bbd,
        0x2 * _0x12d6bc * _0x389bbd,
      ),
      _0x5cf09b["restore"]());
};
_0x40c625["prototype"]["animalInfo"] = function () {
  var _0x1f49d0 = {};
  _0x1f49d0["aniName"] =
    0x1 == this["animalSpecies"] ? "King\x20Dragon" : "Black Dragon";
  _0x1f49d0["aniCol"] = "#FF9000";
  _0x1f49d0["skinName"] = this["getSkinName"]();
  _0x1f49d0["upgradeText"] = "UPGRADED to " + _0x1f49d0["aniName"];
  _0x1f49d0["upgradeText"] =
    0x1 == this["animalSpecies"]
      ? _0x1f49d0["upgradeText"] +
        "!\nYou got firestream that burns your victim alive! Watch your tail and slap them hard."
      : _0x1f49d0["upgradeText"] +
        "!\n Black dragons drink lava instead of water! Black dragons only heal on healing stones/lava!";
  _0x1f49d0["aniCol"] = "black";
  return _0x1f49d0;
};
_0x40c625["prototype"]["getAbilityInfo"] = function (_0x9c4aaa) {
  _0x9c4aaa = {};
  _0x9c4aaa["abilName"] =
    0x1 == this["animalSpecies"]
      ? "Firestream\n& Tail slap"
      : "Multi Fireballs";
  _0x9c4aaa["abilImg"] = "img/fire.png";
  return _0x9c4aaa;
};
function _0x40c625() {
  this["lava"] = 0x0;
  _0x40c625["superClass"]["call"](this, cNum_rightClick);
}
window["BlackDragon"] = _0x40c625;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x40c625,
  cNum_rightClick,
  a_blackDragon,
);
_0x589c0f = _0x26202f;
_0x300dfd["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x300dfd["prototype"]["constructor"] = _0x300dfd;
_0x300dfd["superClass"] = _0x589c0f;
_0x300dfd["prototype"]["getSkinName"] = function () {
  return (
    "/honeybee/honeybee" +
    (0x0 == this["specType"] || void 0x0 == this["specType"]
      ? ""
      : this["specType"])
  );
};
_0x300dfd["prototype"]["drawSkinCustomization"] = function () {
  _0x5cf09b["save"]();
  var _0x251c50 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
    _0x425679 = _0x525408 ? 0x0 : _0x1e0ff5(_0x251c50, 0.2, 0.3, 0x2),
    _0x251c50 = _0x525408 ? 0x0 : _0x1e0ff5(_0x251c50, 0.2, 0.3, 0x2),
    _0x3e382f = 0.6 * this["rad"],
    _0x2940bd = _0x16cb24("skins/honeybee/honeybee_wing2.png");
  if (_0x2940bd) {
    _0x5cf09b["save"]();
    var _0x3bad69 = -(-0x2 + _0x251c50) * _0x52a3b5(-0x19);
    _0x5cf09b["globalAlpha"] = 0.6;
    _0x5cf09b["rotate"](_0x52a3b5(-0xa) + _0x3bad69);
    var _0x3bad69 = this["rad"],
      _0xd17fb2 = 1.4 * _0x3e382f,
      _0x478cde = 2.3 * _0x3e382f;
    _0x5cf09b["drawImage"](
      _0x2940bd,
      0x0 + -0.5 * _0xd17fb2,
      _0x3bad69 + -1.6 * _0x478cde,
      _0xd17fb2,
      _0x478cde,
    );
    _0x5cf09b["restore"]();
  }
  if ((_0x2940bd = _0x16cb24("skins/honeybee/honeybee_wing1.png")))
    (_0x5cf09b["save"](),
      (_0x3bad69 = -(-0x2 + _0x251c50) * _0x52a3b5(0x19)),
      (_0x5cf09b["globalAlpha"] = 0.6),
      _0x5cf09b["rotate"](_0x52a3b5(0xa) + _0x3bad69),
      (_0x3bad69 = this["rad"]),
      (_0xd17fb2 = 2.3 * _0x3e382f * 0.7),
      (_0x478cde = 2.3 * _0x3e382f),
      _0x5cf09b["drawImage"](
        _0x2940bd,
        0x0 + -0.5 * _0xd17fb2,
        _0x3bad69 + -1.6 * _0x478cde,
        _0xd17fb2,
        _0x478cde,
      ),
      _0x5cf09b["restore"]());
  if ((_0x2940bd = _0x16cb24("skins/honeybee/honeybee_wing1.png")))
    (_0x5cf09b["save"](),
      (_0x3bad69 = -(-0x2 + _0x425679) * _0x52a3b5(0x1e)),
      (_0x5cf09b["globalAlpha"] = 0.5),
      _0x5cf09b["rotate"](_0x52a3b5(0x14) + _0x3bad69),
      (_0x3bad69 = this["rad"]),
      (_0xd17fb2 = 1.4 * _0x3e382f),
      (_0x478cde = 2.3 * _0x3e382f),
      _0x5cf09b["drawImage"](
        _0x2940bd,
        0x0 + -0.5 * _0xd17fb2,
        _0x3bad69 + -1.7 * _0x478cde,
        _0xd17fb2,
        _0x478cde,
      ),
      _0x5cf09b["restore"]());
  if ((_0x2940bd = _0x16cb24("skins/honeybee/honeybee_wing2.png")))
    (_0x5cf09b["save"](),
      (_0x3bad69 = -(-0x2 + _0x425679) * _0x52a3b5(-0x1e)),
      (_0x5cf09b["globalAlpha"] = 0.5),
      _0x5cf09b["rotate"](_0x52a3b5(-0x14) + _0x3bad69),
      (_0x3bad69 = this["rad"]),
      (_0xd17fb2 = 1.4 * _0x3e382f),
      (_0x478cde = 2.3 * _0x3e382f),
      _0x5cf09b["drawImage"](
        _0x2940bd,
        0x0 + -0.5 * _0xd17fb2,
        _0x3bad69 + -1.7 * _0x478cde,
        _0xd17fb2,
        _0x478cde,
      ),
      _0x5cf09b["restore"]());
  _0x5cf09b["restore"]();
};
function _0x300dfd() {
  _0x300dfd["superClass"]["call"](this, cNum_rightClick);
}
window["Honeybee"] = _0x300dfd;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x300dfd,
  cNum_rightClick,
  a_honeyBee,
);
_0x589c0f = _0x26202f;
_0x46ccfd["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x46ccfd["prototype"]["constructor"] = _0x46ccfd;
_0x46ccfd["superClass"] = _0x589c0f;
_0x46ccfd["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ef;
};
_0x46ccfd["prototype"]["getSkinName"] = function () {
  return (
    "/phoenix/phoenix" +
    (0x0 == this["specType"] || void 0x0 == this["specType"]
      ? ""
      : this["specType"])
  );
};
_0x46ccfd["prototype"]["getSkinPart"] = function (_0x38a0ea) {
  return _0x16cb24("skins/phoenix/" + _0x38a0ea + ".png");
};
_0x46ccfd["prototype"]["drawSkinImg"] = function () {
  if (_0x525408)
    _0x46ccfd["superClass"]["prototype"]["drawSkinImg"]["call"](this);
  else {
    var _0x1f577d = 0x1f4 / 0x154,
      _0x2d6033 = this["rad"] - this["outlineW"],
      _0x21a6c6 = this["getSkinPart"]("phoenix_body"),
      _0x20474e = this["getSkinPart"]("phoenix_head"),
      _0x18991d = Math["trunc"](_0x2d5a16 / 0xa6) % 0x6,
      _0x29785c = this["getSkinPart"]("/tail_mid/tail_mid_" + _0x18991d);
    _0x29785c &&
      _0x5cf09b["drawImage"](
        _0x29785c,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x18991d = Math["trunc"](_0x2d5a16 / 0xa6) % 0x6;
    _0x29785c = Math["trunc"](_0x2d5a16 / 0xfa) % 0x6;
    _0x18991d = this["getSkinPart"]("/tail/tail_" + _0x18991d);
    _0x29785c = this["getSkinPart"]("tail_flipped/tail_" + _0x29785c);
    _0x18991d &&
      _0x5cf09b["drawImage"](
        _0x18991d,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x29785c &&
      _0x5cf09b["drawImage"](
        _0x29785c,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x21a6c6 &&
      _0x5cf09b["drawImage"](
        _0x21a6c6,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    var _0x29785c = Math["trunc"](_0x2d5a16 / 0x7d) % 0x8,
      _0x21a6c6 = Math["trunc"](_0x2d5a16 / 0x96) % 0x8,
      _0x18991d = this["getSkinPart"](
        "wing_flame_orange/wing_flame_orange_" + _0x29785c,
      ),
      _0x3ccd59 = this["getSkinPart"](
        "wing_flame_yellow/wing_flame_yellow_" + _0x21a6c6,
      );
    _0x18991d &&
      _0x5cf09b["drawImage"](
        _0x18991d,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x3ccd59 &&
      _0x5cf09b["drawImage"](
        _0x3ccd59,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x29785c = this["getSkinPart"](
      "wing_flame_orange_flipped/wing_flame_orange_" + _0x29785c,
    );
    _0x21a6c6 = this["getSkinPart"](
      "wing_flame_yellow_flipped/wing_flame_yellow_" + _0x21a6c6,
    );
    _0x29785c &&
      _0x5cf09b["drawImage"](
        _0x29785c,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x21a6c6 &&
      _0x5cf09b["drawImage"](
        _0x21a6c6,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
    _0x20474e &&
      _0x5cf09b["drawImage"](
        _0x20474e,
        -_0x2d6033 * _0x1f577d,
        -_0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
        0x2 * _0x2d6033 * _0x1f577d,
      );
  }
};
_0x46ccfd["prototype"]["drawWhenUnderwater"] = function () {
  var _0x396a4c =
    0x1 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 1.5) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x5cf09b["fillStyle"] = "#f9d43b";
  var _0x39972b = this["flag_underWater"]
    ? 0.15 * this["rad"]
    : 0.1 * this["rad"];
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    -0.33 * this["rad"],
    Math["max"](0x0, _0x39972b + _0x396a4c),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    -0.32 * this["rad"],
    Math["max"](0x0, _0x39972b - _0x396a4c),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    0.36 * this["rad"],
    Math["max"](0x0, _0x39972b + _0x396a4c),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    0.35 * this["rad"],
    Math["max"](0x0, _0x39972b - _0x396a4c),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
};
function _0x46ccfd() {
  _0x46ccfd["superClass"]["call"](this, cNum_rightClick);
}
window["Phoenix"] = _0x46ccfd;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x46ccfd,
  cNum_rightClick,
  a_phoenix,
);
_0x589c0f = _0x26202f;
_0x5671f6["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5671f6["prototype"]["constructor"] = _0x5671f6;
_0x5671f6["superClass"] = _0x589c0f;
_0x5671f6["prototype"]["animalInfo"] = function () {
  var _0x490c3f = {};
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x490c3f["aniName"] = "Pigeon";
      break;
    case 0x1:
      ((_0x490c3f["aniName"] = "Rare\x20White\x20Dove"),
        (_0x490c3f["upgradeText"] += "\n(Doves fly faster!)"));
  }
  _0x490c3f["aniCol"] = "#FF9000";
  _0x490c3f["skinName"] = this["getSpeciesPath"]("pigeon") + "/pigeon";
  _0x490c3f["upgradeText"] =
    "UPGRADED to " +
    _0x490c3f["aniName"] +
    "!\x0aHold\x20W\x20to\x20fly\x20around.\x20";
  return _0x490c3f;
};
_0x5671f6["prototype"]["getSkinName"] = function () {
  var _0x15e668 = this["getSpeciesPath"]("pigeon") + "/pigeon";
  return (_0x15e668 += 0x0 == this["specType"] ? "" : this["specType"]);
};
_0x5671f6["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x2401b2 = 0x1f4 / 0x154;
    if (this["flag_flying"] && !this["flag_isGrabbed"]) {
      _0x5cf09b["save"]();
      var _0x844a8b = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x844a8b = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x844a8b, 0.5, 0.3, 0x2),
        _0xeb0b53 = _0x16cb24(this["getWing"]("pigeon", 0x1, !0x0));
      if (_0xeb0b53) {
        _0x5cf09b["save"]();
        var _0x4766a1 = -(-0.2 + _0x844a8b) * _0x52a3b5(0x5a),
          _0x3428fb = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x4766a1);
        var _0x4766a1 = this["rad"],
          _0x3e3da6 = 1.24 * _0x3428fb,
          _0x3428fb = 2.5 * _0x3428fb;
        _0x5cf09b["drawImage"](
          _0xeb0b53,
          0x0 + -0.2 * _0x3e3da6,
          _0x4766a1 + -1.7 * _0x3428fb,
          _0x3e3da6,
          _0x3428fb,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0xeb0b53 = _0x16cb24(this["getWing"]("pigeon", 0x2, !0x0))))
        (_0x5cf09b["save"](),
          (_0x4766a1 = -(-0.2 + _0x844a8b) * _0x52a3b5(-0x5a)),
          (_0x3428fb = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x4766a1),
          (_0x4766a1 = this["rad"]),
          (_0x3e3da6 = 1.24 * _0x3428fb),
          (_0x3428fb *= 2.5),
          _0x5cf09b["drawImage"](
            _0xeb0b53,
            0x0 + -0.8 * _0x3e3da6,
            _0x4766a1 + -1.7 * _0x3428fb,
            _0x3e3da6,
            _0x3428fb,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x844a8b = _0x16cb24(this["getHead"]("pigeon", !0x0))) &&
      (_0x5cf09b["save"](),
      (_0x3428fb = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x844a8b,
        -_0x3428fb * _0x2401b2,
        (-_0x3428fb + 0.1 * _0x3428fb) * _0x2401b2,
        0x2 * _0x3428fb * _0x2401b2,
        0x2 * _0x3428fb * _0x2401b2,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x5671f6() {
  _0x5671f6["superClass"]["call"](this, cNum_rightClick);
}
window["Pigeon"] = _0x5671f6;
_0x30ffd8["setCustomClassForGameObjType"](_0x5671f6, cNum_rightClick, a_pigeon);
_0x589c0f = _0x26202f;
_0x157e79["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x157e79["prototype"]["constructor"] = _0x157e79;
_0x157e79["superClass"] = _0x589c0f;
_0x157e79["prototype"]["getWing"] = function (_0x5b50d4, _0x117fc5, _0x5427fd) {
  _0x5427fd =
    "skins/" +
    (0x5 == this["animalSpecies"]
      ? this["getSpeciesPath"](_0x5b50d4)
      : _0x5b50d4);
  switch (_0x117fc5) {
    case 0x1:
      return _0x5427fd + "/" + _0x5b50d4 + "_wing1.png";
    case 0x2:
      return _0x5427fd + "/" + _0x5b50d4 + "_wing2.png";
  }
};
_0x157e79["prototype"]["animalInfo"] = function () {
  var _0x2c8ed3 = {};
  _0x2c8ed3["aniName"] =
    0x4 == this["animalSpecies"]
      ? "Lava Toucan"
      : 0x5 == this["animalSpecies"]
        ? "Rare\x20Toucan"
        : "Toucan";
  _0x2c8ed3["upgradeText"] =
    "UPGRADED to " +
    _0x2c8ed3["aniName"] +
    "!\nHold right click (or W) to fly!\n(HINT: Start flying from a fruit tree or bush to throw fruit upon landing!)";
  _0x2c8ed3["aniCol"] = "#FF9000";
  _0x2c8ed3["skinName"] = this["getSpeciesPath"]("toucan") + "/toucan";
  return _0x2c8ed3;
};
_0x157e79["prototype"]["getSkinName"] = function () {
  return (
    this["getSpeciesPath"]("toucan") +
    "/toucan" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x157e79["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x3a0fff = 0x1f4 / 0x154;
    if (this["flag_flying"] && !this["flag_isGrabbed"]) {
      _0x5cf09b["save"]();
      var _0x176f03 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x176f03 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x176f03, 0.5, 0.3, 0x2),
        _0x213a18 = _0x16cb24(this["getWing"]("toucan", 0x1, !0x0));
      if (_0x213a18) {
        _0x5cf09b["save"]();
        var _0x4b2cbd = -(-0.2 + _0x176f03) * _0x52a3b5(0x5a),
          _0x5e5a9c = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x4b2cbd);
        var _0x4b2cbd = this["rad"],
          _0x3da464 = 1.24 * _0x5e5a9c,
          _0x5e5a9c = 2.5 * _0x5e5a9c;
        _0x5cf09b["drawImage"](
          _0x213a18,
          0x0 + -0.2 * _0x3da464,
          _0x4b2cbd + -1.7 * _0x5e5a9c,
          _0x3da464,
          _0x5e5a9c,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x213a18 = _0x16cb24(this["getWing"]("toucan", 0x2, !0x0))))
        (_0x5cf09b["save"](),
          (_0x4b2cbd = -(-0.2 + _0x176f03) * _0x52a3b5(-0x5a)),
          (_0x5e5a9c = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x4b2cbd),
          (_0x4b2cbd = this["rad"]),
          (_0x3da464 = 1.24 * _0x5e5a9c),
          (_0x5e5a9c *= 2.5),
          _0x5cf09b["drawImage"](
            _0x213a18,
            0x0 + -0.8 * _0x3da464,
            _0x4b2cbd + -1.7 * _0x5e5a9c,
            _0x3da464,
            _0x5e5a9c,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x176f03 = _0x16cb24(this["getHead"]("toucan", !0x0))) &&
      (_0x5cf09b["save"](),
      (_0x5e5a9c = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x176f03,
        -_0x5e5a9c * _0x3a0fff,
        (-_0x5e5a9c + 0.1 * _0x5e5a9c) * _0x3a0fff,
        0x2 * _0x5e5a9c * _0x3a0fff,
        0x2 * _0x5e5a9c * _0x3a0fff,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x157e79() {
  _0x157e79["superClass"]["call"](this, cNum_rightClick);
}
window["Toucan"] = _0x157e79;
_0x30ffd8["setCustomClassForGameObjType"](_0x157e79, cNum_rightClick, a_toucan);
_0x589c0f = _0x26202f;
_0x3e8ac2["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3e8ac2["prototype"]["constructor"] = _0x3e8ac2;
_0x3e8ac2["superClass"] = _0x589c0f;
_0x3e8ac2["prototype"]["animalInfo"] = function () {
  var _0x43da47 = {};
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x43da47["aniName"] = "Tiger";
      break;
    case 0x1:
      _0x43da47["aniName"] = "rare White Tiger";
  }
  _0x43da47["aniName"] = "Tiger";
  _0x43da47["aniDesc"] = "";
  _0x43da47["upgradeText"] =
    "UPGRADED to " +
    _0x43da47["aniName"] +
    "!\n Tigers can launch an ambush attack (HOLD W to grow a bush)!";
  _0x43da47["aniCol"] = "#FF9000";
  _0x43da47["skinName"] = "tiger/" + this["animalSpecies"] + "/tiger";
  return _0x43da47;
};
_0x3e8ac2["prototype"]["getSkinName"] = function () {
  return (
    "tiger/" +
    this["animalSpecies"] +
    "/tiger" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
function _0x3e8ac2() {
  _0x3e8ac2["superClass"]["call"](this, cNum_rightClick);
}
window["Tiger"] = _0x3e8ac2;
_0x30ffd8["setCustomClassForGameObjType"](_0x3e8ac2, cNum_rightClick, a_tiger);
_0x589c0f = _0x26202f;
_0x1ae4eb["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1ae4eb["prototype"]["constructor"] = _0x1ae4eb;
_0x1ae4eb["superClass"] = _0x589c0f;
_0x1ae4eb["prototype"]["getSkinName"] = function () {
  return "boaConstrictor" + (this["flag_usingAbility"] ? "2" : "");
};
_0x1ae4eb["prototype"]["drawUnderSkinImg"] = function () {
  if (!this["flag_usingAbility"]) {
    var _0x1e2b82 = this["rad"] - this["outlineW"],
      _0xab016d = 0x1f4 / 0x154,
      _0x1fbb74 = _0x16cb24("skins/boa/tongue.png"),
      _0xe8806d = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0xe8806d = _0x525408 ? 0x0 : _0x1e0ff5(_0xe8806d, 0.5, 0x5, 0.5),
      _0x35c334 = _0x525408 ? 0x0 : 0x5;
    _0x1fbb74 &&
      _0x5cf09b["drawImage"](
        _0x1fbb74,
        -_0x1e2b82 * _0xab016d,
        -(_0x1e2b82 + _0x35c334 + _0xe8806d) * _0xab016d,
        0x2 * _0x1e2b82 * _0xab016d,
        0x2 * _0x1e2b82 * _0xab016d,
      );
  }
};
function _0x1ae4eb() {
  _0x1ae4eb["superClass"]["call"](this, cNum_rightClick);
}
window["BoaConstrictor"] = _0x1ae4eb;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1ae4eb,
  cNum_rightClick,
  a_boaConstrictor,
);
_0x589c0f = _0x26202f;
_0x116f2d["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x116f2d["prototype"]["constructor"] = _0x116f2d;
_0x116f2d["superClass"] = _0x589c0f;
_0x116f2d["prototype"]["getSkinName"] = function () {
  return "cobra" + (this["flag_usingAbility"] ? "2" : "");
};
_0x116f2d["prototype"]["drawUnderSkinImg"] = function () {
  if (!this["flag_usingAbility"]) {
    var _0x40929f = this["rad"] - this["outlineW"],
      _0x4c1d5f = 0x1f4 / 0x154,
      _0x1d558e = _0x16cb24("skins/boa/tongue.png"),
      _0x52aa23 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x52aa23 = _0x525408 ? 0x0 : _0x1e0ff5(_0x52aa23, 0.5, 0x5, 0.5),
      _0x49d8ff = _0x525408 ? 0x0 : 0x5;
    _0x1d558e &&
      _0x5cf09b["drawImage"](
        _0x1d558e,
        -_0x40929f * _0x4c1d5f,
        -(_0x40929f + _0x49d8ff + _0x52aa23) * _0x4c1d5f,
        0x2 * _0x40929f * _0x4c1d5f,
        0x2 * _0x40929f * _0x4c1d5f,
      );
  }
};
function _0x116f2d() {
  _0x116f2d["superClass"]["call"](this, cNum_rightClick);
}
window["Cobra"] = _0x116f2d;
_0x30ffd8["setCustomClassForGameObjType"](_0x116f2d, cNum_rightClick, a_cobra);
_0x589c0f = _0x297890;
_0x2fc778["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2fc778["prototype"]["constructor"] = _0x2fc778;
_0x2fc778["superClass"] = _0x589c0f;
_0x2fc778["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x2fc778["prototype"]["customDraw"] = function (_0x4167ea) {
  if (_0x525408) {
    if (
      ((_0x4167ea = 0.85),
      (_0x30aaca = 0.5 * (0x1 - _0x4167ea)),
      (_0x4167ea =
        _0x4167ea +
        _0x30aaca +
        _0x30aaca *
          Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8))),
      (_0x30aaca = _0x16cb24("img/fire/" + this["specType"] + "/0.png")))
    )
      ((_0x5b2b85 = 0x0),
        (_0x309a22 = 0.4 * this["rad"]),
        (_0x1a3ab1 = (0x2 * this["rad"] * (0x2 + 0x2 * _0x4167ea)) / 0x3),
        (_0x2aebe3 = 0x2 * this["rad"] * _0x4167ea),
        (_0xfb6802 = 0.5),
        (_0x2acc07 = 0.95),
        _0x5cf09b["save"](),
        _0x5cf09b["rotate"](this["angle"]),
        _0x5cf09b["drawImage"](
          _0x30aaca,
          _0x5b2b85 + _0x1a3ab1 * -_0xfb6802,
          _0x309a22 + _0x2aebe3 * -_0x2acc07,
          _0x1a3ab1,
          _0x2aebe3,
        ),
        _0x5cf09b["restore"]());
  } else {
    _0x4167ea = 0.15;
    var _0x30aaca = 0.5 * (0.8 - _0x4167ea);
    _0x4167ea =
      _0x4167ea +
      _0x30aaca +
      _0x30aaca * Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] *= _0x4167ea;
    _0x5cf09b["restore"]();
    _0x4167ea = 0.85;
    _0x30aaca = 0.5 * (0x1 - _0x4167ea);
    _0x4167ea =
      _0x4167ea +
      _0x30aaca +
      _0x30aaca * Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
    if (
      (_0x30aaca = _0x16cb24(
        "img/fire/" +
          this["specType"] +
          "/" +
          (Math["trunc"](_0x2d5a16 / 0x78) % 0x5) +
          ".png",
      ))
    ) {
      var _0x5b2b85 = 0x0,
        _0x309a22 = 0.4 * this["rad"],
        _0x1a3ab1 = (0x2 * this["rad"] * (0x2 + 0x2 * _0x4167ea)) / 0x3,
        _0x2aebe3 = 0x2 * this["rad"] * _0x4167ea,
        _0xfb6802 = 0.5,
        _0x2acc07 = 0.95;
      _0x5cf09b["save"]();
      _0x5cf09b["globalAlpha"] =
        _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x4167ea;
      _0x5cf09b["rotate"](this["angle"]);
      _0x5cf09b["drawImage"](
        _0x30aaca,
        _0x5b2b85 + _0x1a3ab1 * -_0xfb6802,
        _0x309a22 + _0x2aebe3 * -_0x2acc07,
        _0x1a3ab1,
        _0x2aebe3,
      );
      _0x5cf09b["restore"]();
    }
  }
};
function _0x2fc778() {
  _0x2fc778["superClass"]["call"](this, o_fire);
  this["webTransparency"] = 0x0;
  this["drawEffectScale_Slow"] = this["doesDrawEffectScale"] = !0x0;
}
window["Fire"] = _0x2fc778;
_0x30ffd8["setCustomClassForGameObjType"](_0x2fc778, o_fire);
_0x589c0f = _0x297890;
_0x91e57b["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x91e57b["prototype"]["constructor"] = _0x91e57b;
_0x91e57b["superClass"] = _0x589c0f;
_0x91e57b["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x91e57b["prototype"]["customDraw"] = function (_0x18c871) {
  if (_0x525408) {
    if (
      (console["log"]("its\x20low\x20graphic!"),
      (_0x18c871 = _0x16cb24("img/fireball/" + this["specType"] + "/0.png")))
    )
      ((_0x594404 = 0.85),
        (_0x423444 = 0.5 * (0x1 - _0x594404)),
        (_0x594404 =
          _0x594404 +
          _0x423444 +
          _0x423444 *
            Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8))),
        (_0x423444 = 0x0),
        (_0x195826 = 0.4 * this["rad"]),
        (_0x42ff59 = (0x2 * this["rad"] * (0x2 + 0x2 * _0x594404)) / 0x3),
        (_0x3eb86d = 3.5 * this["rad"] * _0x594404),
        (_0x3de2ad = 0.5),
        (_0x1fb16b = 0.95),
        _0x5cf09b["save"](),
        _0x5cf09b["rotate"](this["angle"]),
        _0x5cf09b["drawImage"](
          _0x18c871,
          _0x423444 + _0x42ff59 * -_0x3de2ad,
          _0x195826 + _0x3eb86d * -_0x1fb16b,
          _0x42ff59,
          _0x3eb86d,
        ),
        _0x5cf09b["restore"]());
  } else {
    var _0x594404 = 0.15,
      _0x423444 = 0.5 * (0.8 - _0x594404);
    _0x18c871 =
      _0x594404 +
      _0x423444 +
      _0x423444 * Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] *= _0x18c871;
    _0x5cf09b["restore"]();
    _0x594404 = 0.85;
    _0x423444 = 0.5 * (0x1 - _0x594404);
    _0x594404 =
      _0x594404 +
      _0x423444 +
      _0x423444 * Math["sin"](((0x2 * Math["PI"]) / 0x1) * (_0x2d5a16 / 0x3e8));
    if (
      (_0x18c871 = _0x16cb24(
        "img/fireball/" +
          this["specType"] +
          "/" +
          (Math["trunc"](_0x2d5a16 / 0x78) % 0x5) +
          ".png",
      ))
    ) {
      var _0x423444 = 0x0,
        _0x195826 = 0.4 * this["rad"],
        _0x42ff59 = (0x2 * this["rad"] * (0x2 + 0x2 * _0x594404)) / 0x3,
        _0x3eb86d = 3.5 * this["rad"] * _0x594404,
        _0x3de2ad = 0.5,
        _0x1fb16b = 0.95;
      _0x5cf09b["save"]();
      _0x5cf09b["globalAlpha"] =
        _0x5cf09b["globalAlpha"] * this["onFireEffA"] * _0x594404;
      _0x5cf09b["rotate"](this["angle"]);
      _0x5cf09b["drawImage"](
        _0x18c871,
        _0x423444 + _0x42ff59 * -_0x3de2ad,
        _0x195826 + _0x3eb86d * -_0x1fb16b,
        _0x42ff59,
        _0x3eb86d,
      );
      _0x5cf09b["restore"]();
    }
  }
};
function _0x91e57b() {
  _0x91e57b["superClass"]["call"](this, o_fireBall);
}
window["FireBall"] = _0x91e57b;
_0x30ffd8["setCustomClassForGameObjType"](_0x91e57b, o_fireBall);
_0x589c0f = _0x297890;
_0x290bae["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x290bae["prototype"]["constructor"] = _0x290bae;
_0x290bae["superClass"] = _0x589c0f;
_0x290bae["prototype"]["nickName"] = "mope.io";
_0x290bae["prototype"]["fadeAway"] = !0x1;
_0x290bae["prototype"]["webTransparency"] = 0x64;
_0x290bae["prototype"]["carcassType"] = 0x0;
_0x290bae["prototype"]["updateZ"] = function () {
  this["z"] = this["flag_flying"] ? 0x186a0 + this["rad"] / 0xa : -0x64;
};
_0x290bae["prototype"]["getNameSize"] = function () {
  return 0x6;
};
_0x290bae["prototype"]["setNick"] = function (_0x10fc74) {
  this["nickName"] = _0x10fc74;
  null == this["nickTXT"]
    ? ((this["nickTXT"] = new _0x75b278(this["getNameSize"](), "#FFFFFF")),
      (this["nickTXT"]["strokeW"] = 1.5),
      (this["nickTXT"]["renderScale"] = 0x5))
    : this["nickTXT"]["setFontSize"](this["getNameSize"]());
  this["nickTXT"]["setText"](this["nickName"]);
};
_0x290bae["prototype"]["customDraw"] = function (_0x402405) {
  _0x5cf09b["save"]();
  _0x402405 = 0.3;
  if (this["fadeAway"]) {
    var _0x43bee7 = this["webTransparency"] / 0x64;
    _0x5cf09b["globalAlpha"] = _0x43bee7;
    _0x402405 = Math["min"](_0x402405, _0x43bee7);
  } else _0x5cf09b["globalAlpha"] = 0.8;
  if ((_0x43bee7 = _0x16cb24("img/carcass/" + this["carcassType"] + ".png"))) {
    var _0x3e465c = this["rad"];
    _0x5cf09b["rotate"](this["angle"]);
    _0x5cf09b["drawImage"](
      _0x43bee7,
      -_0x3e465c,
      -_0x3e465c,
      0x2 * _0x3e465c,
      0x2 * _0x3e465c,
    );
  }
  _0x5cf09b["restore"]();
  this["drawNickName"](_0x402405);
};
_0x290bae["prototype"]["drawNickName"] = function (_0xaece4f) {
  this["spawnedFromDeadAni"] &&
    this["nickName"] &&
    this["nickTXT"] &&
    !_0x300d10 &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = _0xaece4f),
    (this["nickTXT"]["x"] = 0x0),
    (this["nickTXT"]["y"] = this["rad"]),
    this["nickTXT"]["draw"](),
    _0x5cf09b["restore"]());
};
_0x290bae["prototype"]["spawnedFromDeadAni"] = !0x1;
_0x290bae["prototype"]["readCustomData_onNewlyVisible"] = function (_0x3ba8f4) {
  this["spawnedFromDeadAni"] = 0x1 == _0x3ba8f4["readUInt8"]();
  var _0x1ab79a = _0x3ba8f4["readString"]();
  this["carcassType"] = _0x3ba8f4["readUInt8"]();
  if ((this["fadeAway"] = 0x1 == _0x3ba8f4["readUInt8"]()))
    this["webTransparency"] = _0x3ba8f4["readUInt16"]();
  this["spawnedFromDeadAni"] &&
    this["setNick"](_0x1ab79a ? _0x1ab79a : "mope.io");
};
_0x290bae["prototype"]["readCustomData_onUpdate"] = function (_0x243f1b) {
  _0x290bae["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x243f1b,
  );
  this["flag_flying"] = 0x1 == _0x243f1b["readUInt8"]();
  this["fadeAway"] && (this["webTransparency"] = _0x243f1b["readUInt16"]());
};
function _0x290bae() {
  _0x290bae["superClass"]["call"](this, o_animalCarcass);
  this["shrinkedRad"] = 0x0;
}
window["AnimalCarcass"] = _0x290bae;
_0x30ffd8["setCustomClassForGameObjType"](_0x290bae, o_animalCarcass);
_0x589c0f = _0x297890;
_0x5da220["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5da220["prototype"]["constructor"] = _0x5da220;
_0x5da220["superClass"] = _0x589c0f;
_0x5da220["prototype"]["chilliType"] = 0x0;
_0x5da220["prototype"]["updateZ"] = function () {
  this["z"] = -0x99;
};
_0x5da220["prototype"]["customDraw"] = function (_0x4ade58) {
  _0x5cf09b["save"]();
  if (
    (_0x4ade58 = _0x16cb24(
      "img/chilli/" +
        this["chilliType"] +
        "/chilli" +
        (this["isEdibleOutlined"]() ? "_e" : "") +
        ".png",
    ))
  ) {
    var _0x328921 = this["rad"];
    _0x5cf09b["rotate"](this["angle"]);
    _0x5cf09b["drawImage"](
      _0x4ade58,
      -_0x328921,
      -_0x328921,
      0x2 * _0x328921,
      0x2 * _0x328921,
    );
  }
  _0x5cf09b["restore"]();
};
_0x5da220["prototype"]["readCustomData_onNewlyVisible"] = function (_0x2d2730) {
  this["chilliType"] = _0x2d2730["readUInt8"]();
};
function _0x5da220() {
  _0x5da220["superClass"]["call"](this, o_chilli);
  this["doesDrawEffectScale"] = !0x0;
}
window["Chilli"] = _0x5da220;
_0x30ffd8["setCustomClassForGameObjType"](_0x5da220, o_chilli);
_0x589c0f = _0x26202f;
_0xc9a2c9["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0xc9a2c9["prototype"]["constructor"] = _0xc9a2c9;
_0xc9a2c9["superClass"] = _0x589c0f;
_0xc9a2c9["prototype"]["objSkinSpotsCanvas"] = null;
_0xc9a2c9["prototype"]["getSkinName"] = function () {
  return this["animalInfo"]()["skinName"];
};
_0xc9a2c9["prototype"]["animalInfo"] = function () {
  var _0x2ec8cf = {},
    _0x14e477 = "";
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x2ec8cf["aniName"] = "Cheetah";
      _0x2ec8cf["upgradeText"] =
        "UPGRADED to Cheetah!\n Press W to get a speed boost!";
      _0x14e477 = "cheetah";
      break;
    case 0x1:
      _0x2ec8cf["aniName"] = "Jaguar";
      _0x2ec8cf["upgradeText"] =
        "UPGRADED to JAGUAR!\n Press W to get a speed boost!\n(Jaguars can climb hills!)";
      _0x14e477 = "jaguar";
      break;
    case 0x2:
      _0x2ec8cf["aniName"] = "Leopard";
      _0x2ec8cf["upgradeText"] =
        "UPGRADED to LEOPARD!\n Press W to get a speed boost!\n(Leopards can dive longer)";
      _0x14e477 = "leopard";
      break;
    case 0x3:
      ((_0x2ec8cf["aniName"] = "Black Panther"),
        (_0x2ec8cf["upgradeText"] =
          "UPGRADED\x20to\x20Black\x20Panther!\x0a\x20Press\x20W\x20to\x20get\x20a\x20speed\x20boost!\x0a(Black\x20Panthers\x20are\x20fast\x20on\x20mud)"),
        (_0x14e477 = "blackpanther"));
  }
  _0x2ec8cf["aniCol"] = "#CAC05B";
  _0x2ec8cf["skinName"] = "land/bigcat/" + _0x14e477;
  return _0x2ec8cf;
};
function _0xc9a2c9() {
  _0xc9a2c9["superClass"]["call"](this, cNum_rightClick);
}
window["BigCat"] = _0xc9a2c9;
_0x30ffd8["setCustomClassForGameObjType"](_0xc9a2c9, cNum_rightClick, a_bigCat);
function _0x457911(
  _0x4e892a,
  _0x4bed89,
  _0x28f3cc,
  _0x5c35ac,
  _0x2b7ae6,
  _0x26bfa4,
) {
  var _0x50392d = _0x35e2ae;
  this["x"] = _0x4e892a;
  this["y"] = _0x4bed89;
  this["w"] = _0x28f3cc;
  this["h"] = _0x5c35ac;
  this["label"] = _0x2b7ae6;
  this["font"] = Number(_0x26bfa4) ? Number(_0x26bfa4) : 0x1e;
  this["isVisible"] = !0x0;
  this["hoverColor"] = "#16932A";
  this["defaultColor"] = "#0aa633";
  this["txtAlpha"] = this["alpha"] = 0x1;
  this["ctx"] = _0x5cf09b;
  this["buttonTXT"] = new _0x75b278(0xc, "white");
  this["buttonTXT"]["renderScale"] = 1.5;
  this["textShadow"] = this["showLabeleOnHover"] = this["isHighLighted"] = !0x1;
  this["buttonScaleF"] = 0x1;
  this["strokeWidth"] = 0x4 * _0x50392d;
  this["testPosHitsButton"] = function (_0x36f8b0, _0x5259ca) {
    var _0x28f3cc = this["x"] + this["w"],
      _0x5c35ac = this["y"] + this["h"];
    return _0x36f8b0 < this["x"] || _0x36f8b0 > _0x28f3cc
      ? !0x1
      : _0x5259ca < this["y"] || _0x5259ca > _0x5c35ac
        ? !0x1
        : !0x0;
  };
  this["setPosAndSize"] = function (
    _0x1f6308,
    _0x260ed0,
    _0x199e43,
    _0x3e7ece,
    _0x2236f3,
    _0x5e6353,
  ) {
    this["w"] = _0x199e43;
    this["h"] = _0x3e7ece;
    this["x"] = _0x1f6308 + _0x199e43 * (0.5 - _0x2236f3);
    this["y"] = _0x260ed0 + _0x3e7ece * (0.5 - _0x5e6353);
  };
  this["draw"] = function () {
    this["isVisible"] &&
      (this["update"](),
      this["ctx"]["save"](),
      this["ctx"]["translate"](this["x"], this["y"]),
      this["ctx"]["scale"](this["buttonScaleF"], this["buttonScaleF"]),
      (this["ctx"]["fillStyle"] = this["defaultColor"]),
      (this["ctx"]["strokeStyle"] = "#116c17"),
      (this["ctx"]["lineWidth"] = this["strokeWidth"]),
      this["roundRect"](0x0, 0x0, this["w"], this["h"], 0x5, !0x0, !0x0),
      this["isHighLighted"] &&
        ((this["ctx"]["fillStyle"] = this["hoverColor"]),
        this["roundRect"](0x0, 0x0, this["w"], this["h"], 0x5, !0x0, !0x1)),
      this["showLabeleOnHover"]
        ? this["isHighLighted"] &&
          this["showLabeleOnHover"] &&
          this["drawTextOnHowever"]()
        : ((this["ctx"]["globalAlpha"] = this["txtAlpha"]),
          this["drawText"](this["w"] / 0x2, this["h"] / 0x2)),
      this["ctx"]["restore"](),
      this["onAfterDraw"]());
  };
  this["drawTextOnHowever"] = function () {
    this["drawText"](this["w"] / 0x2, this["h"] / 0x2);
  };
  this["drawText"] = function (_0x2b9d41, _0x400757) {
    this["buttonTXT"]["setText"](this["label"]);
    this["buttonTXT"]["strokeW"] =
      this["isHighLighted"] && !this["textShadow"] ? 0x0 : 0x1;
    this["buttonTXT"]["setFontSize"](this["font"]);
    this["buttonTXT"]["x"] = _0x2b9d41;
    this["buttonTXT"]["y"] = _0x400757;
    this["buttonTXT"]["draw"]();
  };
  this["roundRect"] = function (
    _0x3cae74,
    _0x466c80,
    _0x39bfd3,
    _0x551cc9,
    _0x1963f6,
    _0x42a8a7,
    _0x3c71c7,
  ) {
    "undefined" == typeof _0x3c71c7 && (_0x3c71c7 = !0x0);
    "undefined" === typeof _0x1963f6 && (_0x1963f6 = 0x5);
    if ("number" === typeof _0x1963f6)
      _0x1963f6 = {
        tl: _0x1963f6,
        tr: _0x1963f6,
        br: _0x1963f6,
        bl: _0x1963f6,
      };
    else {
      var _0x2914af = {
          tl: 0x0,
          tr: 0x0,
          br: 0x0,
          bl: 0x0,
        },
        _0x1bbff6;
      for (_0x1bbff6 in _0x2914af)
        _0x1963f6[_0x1bbff6] = _0x1963f6[_0x1bbff6] || _0x2914af[_0x1bbff6];
    }
    this["ctx"]["globalAlpha"] = this["alpha"];
    this["ctx"]["lineWidth"] = 0x2;
    this["ctx"]["beginPath"]();
    this["ctx"]["moveTo"](_0x3cae74 + _0x1963f6["tl"], _0x466c80);
    this["ctx"]["lineTo"](_0x3cae74 + _0x39bfd3 - _0x1963f6["tr"], _0x466c80);
    this["ctx"]["quadraticCurveTo"](
      _0x3cae74 + _0x39bfd3,
      _0x466c80,
      _0x3cae74 + _0x39bfd3,
      _0x466c80 + _0x1963f6["tr"],
    );
    this["ctx"]["lineTo"](
      _0x3cae74 + _0x39bfd3,
      _0x466c80 + _0x551cc9 - _0x1963f6["br"],
    );
    this["ctx"]["quadraticCurveTo"](
      _0x3cae74 + _0x39bfd3,
      _0x466c80 + _0x551cc9,
      _0x3cae74 + _0x39bfd3 - _0x1963f6["br"],
      _0x466c80 + _0x551cc9,
    );
    this["ctx"]["lineTo"](_0x3cae74 + _0x1963f6["bl"], _0x466c80 + _0x551cc9);
    this["ctx"]["quadraticCurveTo"](
      _0x3cae74,
      _0x466c80 + _0x551cc9,
      _0x3cae74,
      _0x466c80 + _0x551cc9 - _0x1963f6["bl"],
    );
    this["ctx"]["lineTo"](_0x3cae74, _0x466c80 + _0x1963f6["tl"]);
    this["ctx"]["quadraticCurveTo"](
      _0x3cae74,
      _0x466c80,
      _0x3cae74 + _0x1963f6["tl"],
      _0x466c80,
    );
    this["ctx"]["closePath"]();
    _0x42a8a7 && this["ctx"]["fill"]();
    _0x3c71c7 && this["ctx"]["stroke"]();
  };
  this["onClick"] = function () {};
  this["onMouseMove"] = function () {};
  this["update"] = function () {};
  this["onInterfaceReset"] = function () {
    _0x232b3f(this["label"] + ".onInterfaceReset");
  };
  this["onAfterDraw"] = function () {};
}
window["InterfaceButton"] = _0x457911;
_0x5dfee9["prototype"] = {
  mode: 0x0,
  state: 0x0,
  myPlayer: null,
};
_0x5dfee9["prototype"]["chatAllowed"] = !0x0;
_0x5dfee9["prototype"]["isHalloween"] = !0x1;
_0x5dfee9["prototype"]["stamp"] = 0x0;
_0x5dfee9["prototype"]["interface"] = function () {};
_0x5dfee9["prototype"]["drawMap"] = function () {};
_0x5dfee9["prototype"]["interfaceReset"] = function () {};
_0x5dfee9["prototype"]["main"] = function (_0x393fb7) {};
_0x5dfee9["prototype"]["onInit"] = function (_0x1b69d3) {};
_0x5dfee9["prototype"]["drawCustomObjs"] = function (_0x84271d) {};
_0x5dfee9["prototype"]["worldUpdate"] = function (_0x14e6d5) {};
_0x5dfee9["prototype"]["setPlayer"] = function () {
  this["myPlayer"] = _0x521331[joystickDirArrowAngle];
};
function _0x5dfee9() {}
_0x589c0f = window["GameMode"] = _0x5dfee9;
_0x565687["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x565687["prototype"]["constructor"] = _0x565687;
_0x565687["superClass"] = _0x589c0f;
_0x565687["prototype"]["safeArea"] = null;
function _0x565687(_0x37ad68) {
  this["mode"] = _0x37ad68;
  this["stamp"] = +new Date();
  this["chatAllowed"] = !0x0;
  this["createInterfaceButtons"]();
}
_0x565687["prototype"]["wastedPopups"] = [];
_0x565687["prototype"]["playerDisplayNum"] = 0x0;
_0x565687["prototype"]["setServerPlayerCount"] = function () {
  _0x1a6044["setText"](_0x5cf4cf(nPlayers) + "\x20players");
  this["playerDisplayNum"] = 0x0 == this["playerDisplayNum"] ? 0x1 : 0x0;
};
_0x565687["prototype"]["interface"] = function () {
  if (-0x1 != this["state"] && this["mode"] == _0x5b6c49) {
    if (_0x8723f2)
      for (
        var _0x54807e = this["wastedPopups"]["length"] - 0x1;
        0x0 <= _0x54807e;
        _0x54807e--
      ) {
        var _0x4abf3e = this["wastedPopups"][_0x54807e];
        _0x4abf3e["draw"]();
        _0x4abf3e["timedOut"] && this["wastedPopups"]["splice"](_0x54807e, 0x1);
      }
    null != this["endScreenCanvas"] &&
      (this["endScreenCanvas"]["width"] &&
        _0x5cf09b["drawImage"](
          this["endScreenCanvas"],
          _0xfb08b / 0x2 - this["endScreenCanvas"]["width"] / 0x2,
          0xf * _0xde5f68,
          this["endScreenCanvas"]["width"],
          this["endScreenCanvas"]["height"],
        ),
      (_0x8723f2 && !isGhost) || _0x5e9ebc(!0x0));
    this["drawInterfaceButtons"]();
  }
};
_0x565687["prototype"]["interfaceReset"] = function () {
  this["dangerCircleMiniMapCanvas"] = this["endScreenCanvas"] = null;
  this["wastedPopups"] = [];
  this["playercount"] = this["lastWastedPopupT"] = 0x0;
  this["safeArea"] = null;
  if (this["interfaceButtons"])
    for (
      var _0x1fac43 = 0x0;
      _0x1fac43 < this["interfaceButtons"]["length"];
      _0x1fac43++
    )
      this["interfaceButtons"][_0x1fac43]["onInterfaceReset"]();
  this["interfaceButtons"] = [];
};
_0x565687["prototype"]["onInit"] = function () {};
_0x565687["prototype"]["playercount"] = 0x0;
_0x565687["prototype"]["setPlayerCount"] = function (_0x23f00c) {
  this["playercount"] = _0x23f00c;
};
_0x565687["prototype"]["showPlayerCount"] = function () {
  _0x5cf09b["save"]();
  var _0x7c4565 = _0xfb08b / 0x2,
    _0x204670 = 0x32 * _0x35e2ae,
    _0x4afa42 = 0x12c * _0x35e2ae;
  _0x5cf09b["globalAlpha"] = 0.35;
  _0x5cf09b["fillStyle"] = "black";
  var _0x6997a1 = 0x1e * _0x35e2ae;
  _0x5cf09b["fillRect"](
    _0x7c4565 - _0x4afa42 / 0x2,
    _0x6997a1,
    _0x4afa42,
    _0x204670,
  );
  _0x5cf09b["globalAlpha"] = 0x1;
  _0x5cf09b["fillStyle"] = "white";
  _0x5cf09b["font"] = 0x1e * _0x35e2ae + "px Arial";
  _0x5cf09b["lineWidth"] = 0x1;
  _0x5cf09b["textAlign"] = "center";
  _0x5cf09b["textBaseline"] = "middle";
  _0x5cf09b["shadowOffsetX"] = 0x1;
  _0x5cf09b["shadowOffsetY"] = 0x1;
  _0x5cf09b["shadowColor"] = "black";
  _0x6997a1 += 0x19 * _0x35e2ae;
  _0x204670 = " player";
  0x1 < this["playercount"] && (_0x204670 += "s");
  if (this["state"] == battleRoyal_inProgress) _0x204670 += " alive!";
  else if (
    this["state"] == battleRoyal_waitingForPlayers ||
    this["state"] == battleRoyal_ready
  )
    _0x204670 += " joined";
  _0x5cf09b["fillText"](this["playercount"] + _0x204670, _0x7c4565, _0x6997a1);
  _0x5cf09b["restore"]();
};
_0x565687["prototype"]["lbCanvas"] = null;
_0x565687["prototype"]["leaderboard"] = function (_0x41404b) {
  null == this["lbCanvas"] &&
    (this["lbCanvas"] = document["createElement"]("canvas"));
  if (_0x41404b) {
    var _0x3ec155 = this["lbCanvas"]["getContext"]("2d"),
      _0x240917;
    _0x240917 = 0x37 + 0x16 * _0x41404b["length"];
    this["lbCanvas"]["width"] = 0x10e;
    this["lbCanvas"]["height"] = _0x240917;
    _0x3ec155["globalAlpha"] = 0.2;
    _0x3ec155["fillStyle"] = "#000000";
    _0x3ec155["fillRect"](
      0x0,
      0x0,
      this["lbCanvas"]["width"],
      this["lbCanvas"]["height"],
    );
    _0x3ec155["globalAlpha"] = 0x1;
    _0x3ec155["fillStyle"] = "#FFFFFF";
    _0x240917 = _0x139312["name"];
    _0x3ec155["font"] = "24px Arial";
    _0x525408 ||
      ((_0x3ec155["shadowOffsetX"] = 0x1), (_0x3ec155["shadowOffsetY"] = 0x1));
    _0x3ec155["shadowColor"] = "black";
    _0x3ec155["fillText"](
      _0x240917,
      this["lbCanvas"]["width"] / 0x2 -
        _0x3ec155["measureText"](_0x240917)["width"] / 0x2,
      0x28,
    );
    var _0x1a3391;
    _0x3ec155["textAlign"] = "left";
    _0x3ec155["font"] = "17px Arial";
    for (_0x1a3391 = 0x0; _0x1a3391 < _0x41404b["length"]; ++_0x1a3391)
      ((_0x240917 = _0x300d10 ? "" : _0x41404b[_0x1a3391]["name"] || "mope.io"),
        (_0x240917 += "\x20(" + _0x4220a9(_0x41404b[_0x1a3391]["xp"]) + ")"),
        (_0x3ec155["fillStyle"] = "#FFFFFF"),
        _0x3ec155["fillText"](_0x240917, 0xf, 0x41 + 0x16 * _0x1a3391));
  }
};
_0x565687["prototype"]["drawLeaderboard"] = function () {
  _0x8723f2 &&
    _0x123ed2 &&
    _0x123ed2["width"] &&
    _0x5cf09b["drawImage"](
      _0x123ed2,
      0xa * _0xde5f68,
      0xa * _0xde5f68,
      _0x123ed2["width"] * _0x35e2ae,
      _0x123ed2["height"] * _0x35e2ae,
    );
};
_0x565687["prototype"]["btnPlayAgain"] = null;
_0x565687["prototype"]["showStats"] = !0x0;
_0x565687["prototype"]["interfaceButtons"] = [];
_0x565687["prototype"]["createInterfaceButtons"] = function () {
  _0x232b3f("calling\x20:\x20createInterfaceButtons\x20");
  this["interfaceButtons"] = [];
};
_0x565687["prototype"]["drawInterfaceButtons"] = function () {
  if (this["interfaceButtons"])
    for (
      var _0x33f340 = 0x0;
      _0x33f340 < this["interfaceButtons"]["length"];
      _0x33f340++
    ) {
      var _0x1ac2e8 = this["interfaceButtons"][_0x33f340];
      _0x1ac2e8["isVisible"] && _0x1ac2e8["draw"]();
    }
};
_0x565687["prototype"]["onResize"] = function () {
  this["drawInterfaceButtons"]();
};
_0x565687["prototype"]["readPlayerStats"] = function (_0x1a180c) {
  var _0x4be46e = [];
  _0x4be46e["rank"] = _0x1a180c["readUInt16"]();
  _0x4be46e["timeAlive"] = _0x1a180c["readUInt16"]();
  _0x4be46e["totalKills"] = _0x1a180c["readUInt16"]();
  _0x4be46e["topRank"] = _0x1a180c["readUInt16"]();
  _0x4be46e["maxXP"] = _0x1a180c["readUInt32"]();
  _0x4be46e["killedBy"] = _0x1a180c["readString"]();
  return _0x4be46e;
};
_0x565687["prototype"]["playerInfo"] = function (_0x43c3e5) {
  isGhost && !_0x519229
    ? ((_0x43c3e5 = this["readPlayerStats"](_0x43c3e5)),
      this["buildEndScreenHTML"](_0x43c3e5))
    : isGhost || (this["endScreenCanvas"] = null);
};
_0x565687["prototype"]["worldUpdate"] = function (_0x2d77a5) {};
_0x565687["prototype"]["drawMap"] = function () {};
_0x565687["prototype"]["pieChartCanvas"] = null;
_0x565687["prototype"]["teamColors"] = {
  0: "white",
  1: "#B6CF40",
};
_0x565687["prototype"]["endScreenDisplayed"] = !0x1;
_0x565687["prototype"]["buildEndScreenHTML"] = function (_0x51d663) {
  if (!this["endScreenDisplayed"]) {
    this["endScreenDisplayed"] = !0x0;
    var _0x4e059b;
    _0x4e059b =
      "" + ("<div class='msg'>YOU WERE #" + _0x51d663["rank"] + "</div>");
    _0x4e059b =
      _0x4e059b +
      "<div class='row'><div class='label'>Killed by:</div>" +
      ("<div class='value2'>" + _0x51d663["killedBy"] + "</div>");
    _0x4e059b =
      _0x4e059b +
      "</div><div class='row'><div class='col1'><div class='label'>Time alive:</div>" +
      ("<div\x20class=\x27value\x27>" +
        _0x3d79c4(_0x51d663["timeAlive"]) +
        "</div>");
    _0x4e059b =
      _0x4e059b +
      "</div><div class='col2'><div class='label'>Total kills:</div>" +
      ("<div\x20class=\x27value\x27>" + _0x51d663["totalKills"] + "</div>");
    _0x4e059b =
      _0x4e059b +
      "</div></div><div\x20class=\x27row\x27><div\x20class=\x27col1\x27><div\x20class=\x27label\x27>Top\x20rank:</div>" +
      ("<div\x20class=\x27value\x27>" + _0x51d663["topRank"] + "</div>");
    _0x4e059b =
      _0x4e059b +
      "</div><div class='col2'><div class='label'>Max xp:</div>" +
      ("<div class='value'>" + _0x4220a9(_0x51d663["maxXP"]) + "</div>");
    _0x4e059b +=
      "</div></div><div style='clear:both;'></div><div class='btnDiv'><button id='btnMopeOptions' class='btn'>      CONTINUE      </button></div><div style='clear:both;'></div>";
    if ((_0x51d663 = document["getElementById"]("endScreen")))
      ((_0x51d663["innerHTML"] = _0x4e059b),
        (_0x51d663["style"]["display"] = "block"),
        document["getElementById"]("mopeMenu"),
        (btnMopeOptions["onclick"] = _0x1db167),
        (document["getElementById"]("moneyRectangle")["style"]["marginTop"] =
          "55px"));
    if (!_0x8723f2 || isGhost)
      document["getElementById"]("startMenuWrapper")["style"]["display"] =
        "block";
  }
};
_0x565687["prototype"]["endScreenCanvas"] = null;
_0x565687["prototype"]["buildEndScreen"] = function (_0x161b58, _0xe5d46b) {
  null == this["endScreenCanvas"] &&
    (this["endScreenCanvas"] = document["createElement"]("canvas"));
  if (null != this["endScreenCanvas"]) {
    var _0x31e655 = this["endScreenCanvas"]["getContext"]("2d");
    this["endScreenCanvas"]["width"] = 0x1ae;
    this["endScreenCanvas"]["height"] = 0xfa;
    _0x31e655["globalAlpha"] = 0.2;
    _0x31e655["fillStyle"] = "#000000";
    _0x31e655["fillRect"](
      0x0,
      0x0,
      this["endScreenCanvas"]["width"],
      this["endScreenCanvas"]["height"],
    );
    _0x31e655["fillStyle"] = "#000000";
    _0x31e655["fillRect"](
      0x5,
      0x5,
      this["endScreenCanvas"]["width"] - 0xa,
      this["endScreenCanvas"]["height"] - 0xa,
    );
    var _0x5287ec;
    _0x31e655["globalAlpha"] = 0x1;
    _0x31e655["fillStyle"] = "#FFFFFF";
    _0x31e655["font"] = "30px Arial";
    _0x5287ec = 0x3c;
    var _0x4743c3 = "Final Stats";
    _0x31e655["font"] = "30px Arial";
    _0x31e655["fillText"](
      _0x4743c3,
      this["endScreenCanvas"]["width"] / 0x2 -
        _0x31e655["measureText"](_0x4743c3)["width"] / 0x2,
      _0x5287ec,
    );
    _0x31e655["font"] = "20px Arial";
    _0x5287ec += 0x2d;
    _0x4743c3 = "You\x20were\x20#" + _0xe5d46b["rank"];
    _0x31e655["fillText"](
      _0x4743c3,
      this["endScreenCanvas"]["width"] / 0x2 -
        _0x31e655["measureText"](_0x4743c3)["width"] / 0x2,
      _0x5287ec,
    );
    _0x5287ec += 0x28;
    _0x3d79c4(_0xe5d46b["timeAlive"]);
    _0x4743c3 = 0x14;
    _0x2a5b19(
      _0x31e655,
      "Killed by",
      _0xe5d46b["killedBy"],
      _0x4743c3,
      _0x5287ec,
    );
    _0x5287ec += 0x28;
    _0x2a5b19(
      _0x31e655,
      "Time\x20Alive",
      _0x3d79c4(_0xe5d46b["timeAlive"]),
      _0x4743c3,
      _0x5287ec,
    );
    _0x2a5b19(
      _0x31e655,
      "Total\x20Kills",
      _0xe5d46b["totalKills"],
      _0x4743c3 + 0xd2,
      _0x5287ec,
    );
    _0x5287ec += 0x28;
    _0x4743c3 = 0x14;
    _0x2a5b19(
      _0x31e655,
      "Top rank",
      _0xe5d46b["topRank"],
      _0x4743c3,
      _0x5287ec,
    );
    _0x4743c3 += 0xd2;
    _0x2a5b19(
      _0x31e655,
      "Max XP",
      _0x4220a9(_0xe5d46b["maxXP"]),
      _0x4743c3,
      _0x5287ec,
    );
  }
};
_0x565687["prototype"]["lastWastedPopupT"] = 0x0;
_0x565687["prototype"]["onPlayerWasted"] = function (_0x3c75f1) {
  0.7 < (_0x2d5a16 - this["lastWastedPopupT"]) / 0x3e8 &&
    ((this["lastWastedPopupT"] = _0x2d5a16),
    (_0x3c75f1 = new _0x84b769(_0x3c75f1 + " wasted!", 0x28, "red", 0x5dc)),
    this["wastedPopups"]["push"](_0x3c75f1));
};
window["FreeForAll"] = _0x565687;
_0x4c36e0 = _0x12b128;
_0x589c0f = _0x9928bf;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x4c36e0["prototype"]["arenaState"] = 0x0;
_0x4c36e0["prototype"]["fightNumber"] = 0x0;
_0x4c36e0["prototype"]["timer"] = 0x0;
_0x4c36e0["prototype"]["timerTxt"] = null;
_0x4c36e0["prototype"]["p1Name"] = null;
_0x4c36e0["prototype"]["p2Name"] = null;
_0x4c36e0["prototype"]["p1Bites"] = 0x0;
_0x4c36e0["prototype"]["p2Bites"] = 0x0;
_0x4c36e0["prototype"]["arenaRad"] = 0xa;
_0x4c36e0["prototype"]["nArenaRad"] = 0xa;
_0x4c36e0["prototype"]["oArenaRad"] = 0xa;
_0x4c36e0["prototype"]["isCountdownTimer"] = !0x0;
_0x4c36e0["prototype"]["p1ID"] = 0x0;
_0x4c36e0["prototype"]["p2ID"] = 0x0;
_0x12b128["prototype"]["setTimer"] = function (_0x4ac183) {
  var _0x438bce;
  _0x438bce = this["isCountdownTimer"]
    ? "" + _0x4ac183
    : "FIGHT\n#" + this["fightNumber"];
  var _0x3985c3 = 0x19;
  this["isCountdownTimer"] &&
    (_0x3985c3 = Number(_0x4ac183) ? 0x1e : _0x3985c3);
  null == this["timerTxt"]
    ? ((this["timerTxt"] = new _0x75b278(_0x3985c3, "#FFFFFF")),
      (this["timerTxt"]["strokeW"] = 0x2),
      (this["timerTxt"]["multiLine"] = !0x0),
      (this["timerTxt"]["renderScale"] = 0x5))
    : this["timerTxt"]["setFontSize"](_0x3985c3);
  this["timerTxt"]["setText"](_0x438bce);
};
_0x12b128["prototype"]["playerFontSize"] = 0xa;
_0x12b128["prototype"]["setP1"] = function (_0x169e7b) {
  _0x169e7b = "" + _0x169e7b;
  null == this["p1Name"]
    ? ((this["p1Name"] = new _0x75b278(this["playerFontSize"], "cyan")),
      (this["p1Name"]["strokeW"] = 0x2),
      (this["p1Name"]["multiLine"] = !0x0),
      (this["p1Name"]["renderScale"] = 0x2))
    : this["p1Name"]["setFontSize"](this["playerFontSize"]);
  this["p1Name"]["setText"](_0x169e7b);
};
_0x12b128["prototype"]["setP2"] = function (_0x297344) {
  _0x297344 = "" + _0x297344;
  null == this["p2Name"]
    ? ((this["p2Name"] = new _0x75b278(this["playerFontSize"], "yellow")),
      (this["p2Name"]["strokeW"] = 0x2),
      (this["p2Name"]["multiLine"] = !0x0),
      (this["p2Name"]["renderScale"] = 0x2))
    : this["p2Name"]["setFontSize"](this["playerFontSize"]);
  this["p2Name"]["setText"](_0x297344);
};
_0x12b128["prototype"]["updateZ"] = function () {
  this["z"] = 0x186a2;
};
_0x12b128["prototype"]["dotX"] = 0.33;
_0x12b128["prototype"]["dotY"] = 0.77;
var fx = 0x23,
  fy = 0.72;
_0x12b128["prototype"]["glowEffect"] = 0x0;
_0x12b128["prototype"]["customDraw"] = function (_0x284692) {
  _0x5cf09b["save"]();
  _0x5cf09b["rotate"](-0.5 * Math["PI"]);
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](0x0, 0x0, this["rad"] + 0x2, 0x0, 0x2 * Math["PI"], !0x1);
  _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"], !0x0);
  _0x5cf09b["fillStyle"] = "#32ff00";
  _0x5cf09b["closePath"]();
  _0x5cf09b["fill"]();
  _0x5cf09b["restore"]();
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.095;
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"], !0x1);
  _0x5cf09b["arc"](0x0, 0x0, this["arenaRad"], 0x0, 0x2 * Math["PI"], !0x0);
  _0x5cf09b["fillStyle"] = "red";
  _0x5cf09b["closePath"]();
  _0x5cf09b["fill"]();
  _0x5cf09b["restore"]();
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](0x0, 0x0, this["arenaRad"], 0x0, 0x2 * Math["PI"], !0x1);
  _0x5cf09b["arc"](
    0x0,
    0x0,
    this["arenaRad"] - 0x4,
    0x0,
    0x2 * Math["PI"],
    !0x0,
  );
  _0x5cf09b["fillStyle"] = "#32ff00";
  _0x5cf09b["fill"]();
  _0x5cf09b["closePath"]();
  _0x5cf09b["restore"]();
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x284692 = -0x2 * this["timerAngle"];
  _0x5cf09b["beginPath"]();
  _0x5cf09b["lineWidth"] = 0x4;
  _0x5cf09b["arc"](
    0x0,
    0x0,
    this["arenaRad"] - 0x2,
    0x0,
    _0x284692 * Math["PI"],
  );
  _0x5cf09b["strokeStyle"] = "red";
  _0x5cf09b["stroke"]();
  _0x5cf09b["restore"]();
  _0x5cf09b["restore"]();
  if (null != this["timerTxt"])
    if (0x0 == this["arenaState"])
      ((this["timerTxt"]["x"] = 0x0),
        (this["timerTxt"]["y"] = 0x0),
        this["timerTxt"]["draw"]());
    else if (0x1 == this["arenaState"])
      ((this["timerTxt"]["x"] = 0x0),
        (this["timerTxt"]["y"] = 0.9 * -this["rad"]),
        this["timerTxt"]["draw"]());
    else if (0x2 == this["arenaState"] || 0x3 == this["arenaState"])
      ((this["timerTxt"]["x"] = 0x0),
        (this["timerTxt"]["y"] = 0x0),
        this["timerTxt"]["draw"]());
  if (null != this["p1Name"]) {
    this["p1Name"]["x"] = -this["rad"] / 0x2;
    this["p1Name"]["y"] = 0.65 * -this["rad"];
    this["p1Name"]["draw"]();
    var _0x13987b = -this["rad"] * fy;
    _0x284692 = 0x0 - fx;
    var _0x13987b = _0x13987b - 0x1e,
      _0x117d1c = _0x16cb24("img/fire/0/0.png");
    for (i = 0x0; i < this["getLives"](); i++)
      ((_0x284692 -= 0x21),
        _0x117d1c &&
          (_0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] =
            0x0 < this["roundsWon_p1"] && i + 0x1 <= this["roundsWon_p1"]
              ? 0.8
              : 0.2),
          _0x5cf09b["drawImage"](
            _0x117d1c,
            _0x284692 - 0xf,
            _0x13987b - 0xf,
            0x1e,
            0x1e,
          ),
          _0x5cf09b["restore"]()));
  }
  if (null != this["p2Name"])
    for (
      this["p2Name"]["x"] = this["rad"] / 0x2,
        this["p2Name"]["y"] = 0.65 * -this["rad"],
        this["p2Name"]["draw"](),
        _0x13987b = -this["rad"] * fy,
        _0x284692 = fx,
        _0x13987b -= 0x1e,
        _0x117d1c = _0x16cb24("img/fire/0/0.png"),
        i = 0x0;
      i < this["getLives"]();
      i++
    )
      ((_0x284692 += 0x21),
        _0x117d1c &&
          (_0x5cf09b["save"](),
          (_0x5cf09b["globalAlpha"] =
            0x0 < this["roundsWon_p2"] && i + 0x1 <= this["roundsWon_p2"]
              ? 0.8
              : 0.2),
          _0x5cf09b["drawImage"](
            _0x117d1c,
            _0x284692 - 0xf,
            _0x13987b - 0xf,
            0x1e,
            0x1e,
          ),
          _0x5cf09b["restore"]()));
};
var o_biome_land = 0x1,
  o_hill = 0x3,
  o_hidingHole = 0x5,
  o_bigHidingHole = 0x9;
_0x12b128["prototype"]["getLives"] = function () {
  switch (this["fightType"]) {
    case o_hill:
      return 0x2;
    case o_hidingHole:
      return 0x3;
    case o_bigHidingHole:
      return 0x5;
  }
  return 0x1;
};
_0x12b128["prototype"]["hasAdLoaded"] = !0x1;
_0x12b128["prototype"]["readCustomData_onNewlyVisible"] = function (_0x3e71d8) {
  _0x12b128["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x3e71d8,
  );
  this["p1ID"] = _0x3e71d8["readUInt32"]();
  this["p2ID"] = _0x3e71d8["readUInt32"]();
  this["p1"] = _0x3e71d8["readString"]();
  this["p2"] = _0x3e71d8["readString"]();
  this["p1Wins"] = _0x3e71d8["readUInt8"]();
  this["p2Wins"] = _0x3e71d8["readUInt8"]();
  this["setNames"]();
  this["fightNumber"] = _0x3e71d8["readUInt16"]();
  this["arenaState"] = _0x3e71d8["readUInt8"]();
  _0x3e71d8 = _0x3e71d8["readUInt16"]() / 0x64;
  this["oArenaRad"] = this["arenaRad"];
  this["nArenaRad"] = _0x3e71d8;
};
_0x12b128["prototype"]["timerAngle"] = 0x0;
_0x12b128["prototype"]["nTimerAngle"] = 0x0;
_0x12b128["prototype"]["onLerpUpdate"] = function (_0x2da488) {
  _0x12b128["superClass"]["prototype"]["onLerpUpdate"]["call"](this, _0x2da488);
  this["arenaRad"] += 0.1 * (this["nArenaRad"] - this["arenaRad"]);
  this["timerAngle"] += 0.1 * (this["nTimerAngle"] - this["timerAngle"]);
};
_0x12b128["prototype"]["timeLeft"] = 0x0;
_0x12b128["prototype"]["fightType"] = 0x0;
_0x12b128["prototype"]["rounds"] = 0x0;
_0x12b128["prototype"]["roundsWon_p1"] = 0x0;
_0x12b128["prototype"]["roundsWon_p2"] = 0x0;
_0x12b128["prototype"]["resetArena"] = !0x1;
_0x12b128["prototype"]["readCustomData_onUpdate"] = function (_0x52b457) {
  _0x12b128["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x52b457,
  );
  this["arenaState"] = _0x52b457["readUInt8"]();
  this["fightNumber"] = _0x52b457["readUInt16"]();
  this["fightType"] = _0x52b457["readUInt8"]();
  this["rounds"] = _0x52b457["readUInt8"]();
  var _0x2ea047 = _0x52b457["readUInt16"]() / 0x64;
  this["oArenaRad"] = this["arenaRad"];
  this["nArenaRad"] = _0x2ea047;
  this["p1Bites"] = _0x52b457["readUInt16"]();
  this["p2Bites"] = _0x52b457["readUInt16"]();
  this["roundsWon_p1"] = _0x52b457["readUInt8"]();
  this["roundsWon_p2"] = _0x52b457["readUInt8"]();
  _0x2ea047 = 0x1 == _0x52b457["readUInt8"]();
  this["resetArena"] != _0x2ea047 &&
    ((this["endScreenState"] = 0x0), (this["resetArena"] = _0x2ea047));
  this["setNames"]();
  0x0 == this["arenaState"]
    ? ((this["timer"] = _0x52b457["readUInt16"]() / 0x64),
      (this["isCountdownTimer"] = !0x0),
      0x17 > this["timer"] && this["updateTimer"]())
    : 0x1 == this["arenaState"]
      ? ((this["timer"] = _0x52b457["readUInt16"]() / 0x64),
        (this["timeLeft"] = _0x52b457["readUInt16"]()),
        (this["nTimerAngle"] = this["timeLeft"] / 0x3e8),
        (this["isCountdownTimer"] = !0x1),
        this["updateTimer"]())
      : 0x2 == this["arenaState"]
        ? ((this["winner"] = _0x52b457["readUInt8"]()),
          (this["winnerMsg"] = _0x52b457["readString"]()),
          (_0x52b457 = "" + this["p1"]),
          0x0 == _0x52b457["length"] && (_0x52b457 = "mope.io"),
          (_0x2ea047 = "" + this["p2"]),
          0x0 == _0x2ea047["length"] && (_0x2ea047 = "mope.io"),
          (this["winnerName"] = 0x1 == this["winner"] ? _0x52b457 : _0x2ea047),
          this["displayEndScreen"]())
        : 0x3 == this["arenaState"] &&
          ((this["winner"] = _0x52b457["readUInt8"]()),
          (this["winBonus"] = _0x52b457["readUInt32"]()),
          (this["winnerMsg"] = _0x52b457["readString"]()),
          this["displayEndScreen"]());
};
_0x12b128["prototype"]["endScreenState"] = -0x1;
_0x12b128["prototype"]["endScreenChangeT"] = 0x0;
_0x12b128["prototype"]["resetEndScreenState"] = !0x0;
_0x12b128["prototype"]["displayEndScreen"] = function () {
  _0x2d5a16 >= this["endScreenChangeT"] &&
    (this["endScreenState"]++, (this["endScreenChangeT"] = _0x2d5a16 + 0xbb8));
  null != this["timerTxt"] &&
    (0x0 == this["endScreenState"]
      ? (this["timerTxt"]["setFontSize"](0x28),
        this["timerTxt"]["setText"]("\nKO!"))
      : 0x1 == this["endScreenState"]
        ? (this["timerTxt"]["setFontSize"](0x14),
          this["timerTxt"]["setText"](this["winnerName"] + "\nWON!"))
        : 0x3 == this["endScreenState"] &&
          0x3 == this["arenaState"] &&
          (this["timerTxt"]["setFontSize"](0x14),
          this["timerTxt"]["setText"](
            this["winnerMsg"] + "\nWIN BONUS: " + _0x4220a9(this["winBonus"]),
          )));
};
_0x12b128["prototype"]["challenger"] = null;
_0x12b128["prototype"]["opponent"] = null;
_0x12b128["prototype"]["setNames"] = function () {
  var _0x3c7962 = "" + this["p1"];
  0x0 == _0x3c7962["length"] && (_0x3c7962 = "mope.io");
  var _0x1c2be0 = "" + this["p2"];
  0x0 == _0x1c2be0["length"] && (_0x1c2be0 = "mope.io");
  var _0x34033a = "\x0a(wins:\x20" + this["p1Wins"] + ")",
    _0x2ce4a4 = "\x0a(wins:\x20" + this["p2Wins"] + ")",
    _0x4c0aa5 = "\nbites: " + this["p1Bites"],
    _0x328a79 = "\nbites: " + this["p2Bites"];
  0x3 > this["arenaState"]
    ? ((this["challenger"] = _0x3c7962 + _0x34033a),
      (this["opponent"] = _0x1c2be0 + _0x2ce4a4),
      this["setP1"](_0x3c7962 + _0x34033a + _0x4c0aa5),
      this["setP2"](_0x1c2be0 + _0x2ce4a4 + _0x328a79))
    : 0x3 == this["arenaState"] &&
      (0x1 == this["winner"]
        ? ((this["winnerName"] = _0x3c7962),
          this["setP1"](_0x3c7962 + _0x34033a + _0x4c0aa5),
          (this["p2Name"] = null))
        : 0x2 == this["winner"] &&
          ((this["winnerName"] = _0x1c2be0),
          this["setP2"](_0x1c2be0 + _0x2ce4a4 + _0x328a79),
          (this["p1Name"] = null)));
};
_0x12b128["prototype"]["updateTimer"] = function () {
  var _0x4fe320 = (this["timer"] = Math["round"](this["timer"]));
  if (this["isCountdownTimer"])
    switch (this["timer"]) {
      case 0x17:
        _0x4fe320 = "";
        break;
      case 0x16:
      case 0x15:
        _0x4fe320 = "WELCOME TO 1V1 ARENA";
        break;
      case 0x14:
      case 0x13:
        _0x4fe320 = "FIGHT #" + this["fightNumber"];
        break;
      case 0x12:
      case 0x11:
        _0x4fe320 = "CHALLENGER";
        break;
      case 0x10:
      case 0xf:
        _0x4fe320 = this["challenger"];
        break;
      case 0xe:
      case 0xd:
        _0x4fe320 = "OPPONENT";
        break;
      case 0xc:
      case 0xb:
        _0x4fe320 = this["opponent"];
        break;
      case 0x2:
        _0x4fe320 = "ROUND\x20" + this["rounds"];
        break;
      case 0x1:
        _0x4fe320 = "GET SET";
        break;
      case 0x0:
        _0x4fe320 = "FIGHT";
    }
  this["setTimer"](_0x4fe320);
};
function _0x12b128() {
  _0x12b128["superClass"]["call"](this);
  this["hasAdLoaded"] = !0x1;
}
window["AbilityObj1v1Arena"] = _0x12b128;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x12b128,
  o_abilityGObj,
  ability_1v1Arena,
);
_0x589c0f = _0x26202f;
_0x2174f0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2174f0["prototype"]["constructor"] = _0x2174f0;
_0x2174f0["superClass"] = _0x589c0f;
_0x2174f0["prototype"]["getSkinName"] = function () {
  return "monsters/seamonster";
};
_0x2174f0["prototype"]["drawWhenUnderwater"] = function () {
  var _0x4d7a1e =
    0x1 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 1.5) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["globalAlpha"] = 0.2;
  _0x5cf09b["fillStyle"] = "white";
  var _0x3f0597 = this["flag_underWater"]
    ? 0.15 * this["rad"]
    : 0.1 * this["rad"];
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    -0.33 * this["rad"],
    Math["max"](0x0, _0x3f0597 + _0x4d7a1e),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    -0.32 * this["rad"],
    Math["max"](0x0, _0x3f0597 - _0x4d7a1e),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    0.36 * this["rad"],
    Math["max"](0x0, _0x3f0597 + _0x4d7a1e),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    0.35 * this["rad"],
    Math["max"](0x0, _0x3f0597 - _0x4d7a1e),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  if ((_0x4d7a1e = _0x16cb24("img/seamonster-dive.png"))) {
    _0x3f0597 = 0x1f4 / 0x154;
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] = 0.4;
    var _0x5cfd22 = this["rad"];
    _0x5cf09b["drawImage"](
      _0x4d7a1e,
      -_0x5cfd22 * _0x3f0597,
      (-_0x5cfd22 + 0.4 * _0x5cfd22) * _0x3f0597,
      0x2 * _0x5cfd22 * _0x3f0597,
      0x2 * _0x5cfd22 * _0x3f0597,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x2174f0() {
  _0x2174f0["superClass"]["call"](this, cNum_rightClick);
}
window["SeaMonster"] = _0x2174f0;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x2174f0,
  cNum_rightClick,
  a_seaMonster,
);
_0x589c0f = _0x26202f;
_0x511979["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x511979["prototype"]["constructor"] = _0x511979;
_0x511979["superClass"] = _0x589c0f;
_0x511979["prototype"]["getSkinName"] = function () {
  return "monsters/landmonster";
};
_0x511979["prototype"]["drawWhenUnderwater"] = function () {
  var _0x535906 =
    0x1 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 1.5) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["globalAlpha"] = 0.3;
  _0x5cf09b["fillStyle"] = "#f9d43b";
  var _0x139699 = this["flag_underWater"]
    ? 0.15 * this["rad"]
    : 0.1 * this["rad"];
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    -0.33 * this["rad"],
    Math["max"](0x0, _0x139699 + _0x535906),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    -0.32 * this["rad"],
    Math["max"](0x0, _0x139699 - _0x535906),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.35 * this["rad"],
    0.36 * this["rad"],
    Math["max"](0x0, _0x139699 + _0x535906),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    -0.35 * this["rad"],
    0.35 * this["rad"],
    Math["max"](0x0, _0x139699 - _0x535906),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
};
function _0x511979() {
  _0x511979["superClass"]["call"](this, cNum_rightClick);
}
window["LandMonster"] = _0x511979;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x511979,
  cNum_rightClick,
  a_landMonster,
);
_0x589c0f = _0x26202f;
_0x5eeef3["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5eeef3["prototype"]["constructor"] = _0x5eeef3;
_0x5eeef3["superClass"] = _0x589c0f;
_0x5eeef3["prototype"]["getSkinName"] = function () {
  return "monsters/icemonster/icemonster";
};
_0x5eeef3["prototype"]["readCustomData_onNewlyVisible"] = function (_0x346799) {
  _0x5eeef3["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x346799,
  );
  this["readCrystalsInfo"](_0x346799);
};
_0x5eeef3["prototype"]["readCustomData_onUpdate"] = function (_0x1cac04) {
  _0x5eeef3["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x1cac04,
  );
  var _0x46c9ab = _0x1cac04["readUInt8"]();
  for (i = 0x0; i < _0x46c9ab; i++) {
    var _0x4b9f5b = _0x1cac04["readInt16"]() / 0x64,
      _0x4cbcb1 = _0x1cac04["readInt16"]() / 0x64,
      _0x214a85 = _0x1cac04["readUInt16"]() / 0x64,
      _0x4438ae = _0x1cac04["readUInt16"]() / 0x64;
    this["crystals"][i]["nRad"] = _0x214a85;
    0x0 == _0x214a85 && (this["crystals"][i]["rad"] = 0x0);
    this["crystals"][i]["angle"] = _0x4438ae;
    this["crystals"][i]["x"] = _0x4b9f5b;
    this["crystals"][i]["y"] = _0x4cbcb1;
  }
};
_0x5eeef3["prototype"]["crystals"] = [];
_0x5eeef3["prototype"]["readCrystalsInfo"] = function (_0x5ce7fc) {
  var _0x4f0731 = _0x5ce7fc["readUInt8"]();
  this["crystals"] = [];
  for (i = 0x0; i < _0x4f0731; i++) {
    var _0x40b8d7 = _0x5ce7fc["readInt16"]() / 0x64,
      _0x515682 = _0x5ce7fc["readInt16"]() / 0x64,
      _0x4b43a3 = _0x5ce7fc["readUInt16"]() / 0x64,
      _0x1b699b = _0x5ce7fc["readUInt16"]() / 0x64;
    this["crystals"]["push"]({
      x: _0x40b8d7,
      y: _0x515682,
      nRad: _0x4b43a3,
      oRad: _0x4b43a3,
      rad: _0x4b43a3,
      angle: _0x1b699b,
    });
  }
};
var rawMouseX = 0x0,
  rawMouseY = 0x0,
  gameMouseX = 0x0,
  _0x5faba1 = 0xa;
_0x5eeef3["prototype"]["drawSkinCustomization"] = function () {
  var _0x38bb4f = this["rad"] - this["outlineW"];
  for (i = 0x0; i < this["crystals"]["length"]; i++) {
    var _0x5b47f6 = this["crystals"][i];
    if (0x0 != _0x5b47f6["nRad"]) {
      _0x5b47f6["rad"] += 0.01 * (_0x5b47f6["nRad"] - _0x5b47f6["rad"]);
      var _0x5cc55e = _0x5b47f6["x"] * _0x38bb4f,
        _0x5511b5 = _0x5b47f6["y"] * _0x38bb4f,
        _0x48d248 = _0x5b47f6["angle"],
        _0x5b47f6 = _0x5b47f6["rad"];
      _0x5cf09b["save"]();
      _0x5cf09b["translate"](_0x5cc55e, _0x5511b5);
      _0x5cf09b["globalAlpha"] = 0x1;
      _0x5cf09b["rotate"](_0x52a3b5(_0x48d248));
      (_0x5cc55e = _0x16cb24("skins/monsters/icemonster/crystal.png")) &&
        _0x5cf09b["drawImage"](
          _0x5cc55e,
          -_0x5b47f6,
          0x2 * -_0x5b47f6,
          0x2 * _0x5b47f6,
          0x2 * _0x5b47f6,
        );
      _0x5cf09b["restore"]();
    }
  }
};
function _0x5eeef3() {
  _0x5eeef3["superClass"]["call"](this, cNum_rightClick);
}
window["IceMonster"] = _0x5eeef3;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x5eeef3,
  cNum_rightClick,
  a_iceMonster,
);
_0x589c0f = _0x26202f;
_0x3146c9["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3146c9["prototype"]["constructor"] = _0x3146c9;
_0x3146c9["superClass"] = _0x589c0f;
_0x3146c9["prototype"]["getSkinName"] = function () {
  return this["flag_flying"]
    ? "monsters/dinomonster/dinomonster5"
    : "monsters/dinomonster/dinomonster1";
};
_0x3146c9["prototype"]["drawSkinCustomization"] = function () {
  var _0x2a2e4c = "skins/monsters/dinomonster/dinomonster",
    _0x2a2e4c = this["flag_flying"]
      ? _0x2a2e4c + "4"
      : this["flag_usingAbility"]
        ? _0x2a2e4c + "3"
        : _0x2a2e4c + "2";
  if ((_0x2a2e4c = _0x16cb24(_0x2a2e4c + ".png"))) {
    _0x5cf09b["save"]();
    var _0x5b089b = 1.1 * (this["rad"] - this["outlineW"]);
    _0x5cf09b["drawImage"](
      _0x2a2e4c,
      -_0x5b089b * this["skinScale"] * 0.91,
      -_0x5b089b * this["skinScale"] * 1.1,
      0x2 * _0x5b089b * this["skinScale"] * 0.91,
      0x2 * _0x5b089b * this["skinScale"] * 1.1,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x3146c9() {
  _0x3146c9["superClass"]["call"](this, cNum_rightClick);
}
window["DinoMonster"] = _0x3146c9;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x3146c9,
  cNum_rightClick,
  a_dinoMonster,
);
_0x589c0f = _0x297890;
_0x563f84["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x563f84["prototype"]["constructor"] = _0x563f84;
_0x563f84["superClass"] = _0x589c0f;
_0x563f84["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x563f84["prototype"]["customDraw"] = function (_0x1821f6) {
  if ((_0x1821f6 = _0x16cb24("skins/monsters/icemonster/crystalfire.png"))) {
    _0x5cf09b["save"]();
    var _0x3f7a06 = 1.5 * this["rad"];
    _0x5cf09b["rotate"](this["angle"] + _0x52a3b5(0xb4));
    _0x5cf09b["drawImage"](
      _0x1821f6,
      -_0x3f7a06,
      -_0x3f7a06,
      0x2 * _0x3f7a06,
      2.5 * _0x3f7a06,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x563f84() {
  _0x563f84["superClass"]["call"](this, o_iceCrystal);
}
window["IceCrystal"] = _0x563f84;
_0x30ffd8["setCustomClassForGameObjType"](_0x563f84, o_iceCrystal);
_0x589c0f = _0x297890;
_0x631463["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x631463["prototype"]["constructor"] = _0x631463;
_0x631463["superClass"] = _0x589c0f;
_0x631463["prototype"]["updateZ"] = function () {
  this["z"] = -0x65;
};
_0x631463["prototype"]["customDraw"] = function (_0x53a06d) {
  _0x5cf09b["save"]();
  console["log"]("specType:\x20" + this["specType"]);
  0x0 == this["specType"]
    ? (this["drawOutlinedCircle"]("", "#9F8641"),
      (_0x5cf09b["globalAlpha"] = 0.6),
      _0x2da197(
        0x0 + this["rPer"],
        0x1,
        Math["max"](0x0, 0.9 * this["rad"]),
        "#5C4E28",
      ),
      (_0x5cf09b["globalAlpha"] = 0.7),
      _0x2da197(
        0x0 - this["rPer"],
        0x1,
        Math["max"](0x0, 0.8 * this["rad"]),
        "#40371D",
      ),
      (_0x5cf09b["globalAlpha"] = 0.9),
      _0x2da197(
        0x0 - this["rPer"],
        0x1,
        Math["max"](0x0, 0.8 * this["rad"]),
        "#40371D",
      ),
      (_0x5cf09b["globalAlpha"] = 0.5),
      _0x2da197(
        0x0 - 0x3 * this["rPer"],
        0x1,
        Math["max"](0x0, 0.5 * this["rad"]),
        "black",
      ))
    : (this["drawOutlinedCircle"]("", "#9F8641"),
      _0x2da197(
        0x0 - this["rPer"],
        0x0 - this["rPer"],
        Math["max"](0x0, this["rad"] - 0x7),
        "#7E6A35",
      ),
      _0x2da197(
        0x0 + this["rPer"],
        0x1,
        Math["max"](0x0, this["rad"] - 0xe),
        "#5C4E28",
      ),
      _0x2da197(
        0x0 - 0x2 * this["rPer"] - 0x3,
        0x1,
        Math["max"](0x0, this["rad"] - 18.5),
        "#40371D",
      ));
  _0x5cf09b["restore"]();
};
function _0x631463() {
  _0x631463["superClass"]["call"](this, o_spiderWeb);
  this["webTransparency"] = 0x0;
  this["drawEffectScale_Slow"] = this["doesDrawEffectScale"] = !0x0;
}
window["SinkHole"] = _0x631463;
_0x30ffd8["setCustomClassForGameObjType"](_0x631463, o_sinkHole);
_0x589c0f = _0x26202f;
_0x5d86b8["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5d86b8["prototype"]["constructor"] = _0x5d86b8;
_0x5d86b8["superClass"] = _0x589c0f;
_0x5d86b8["prototype"]["drawNickName"] = function (_0x4bf1f6) {
  ((this["flag_usingAbility"] && this["flag_flying"]) ||
    !this["flag_usingAbility"]) &&
    _0x5d86b8["superClass"]["prototype"]["drawNickName"]["call"](
      this,
      _0x4bf1f6,
    );
};
_0x5d86b8["prototype"]["animalInfo"] = function () {
  var _0x38b5cf = {};
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x38b5cf["aniName"] = "Macaw";
      break;
    case 0x1:
      _0x38b5cf["aniName"] = "Blue Macaw";
      break;
    case 0x2:
      _0x38b5cf["aniName"] = "Macaw";
  }
  _0x38b5cf["aniCol"] = "#FF9000";
  _0x38b5cf["skinName"] = this["getSpeciesPath"]("macaw") + "/macaw";
  _0x38b5cf["upgradeText"] =
    "UPGRADED\x20to\x20" +
    (0x2 == this["animalSpecies"] ? "Rare\x20" : "") +
    _0x38b5cf["aniName"] +
    "!\nHold W to fly around.\n(Hint: Use ability on hills to mimic animals) ";
  return _0x38b5cf;
};
_0x5d86b8["prototype"]["getSkinName"] = function () {
  var _0x31314d = this["getSpeciesPath"]("macaw") + "/macaw";
  return (_0x31314d += 0x0 == this["specType"] ? "" : this["specType"]);
};
_0x5d86b8["prototype"]["basicDrawSkinImg"] = function () {
  (this["flag_usingAbility"] &&
    !this["flag_flying"] &&
    0x0 < this["octoDisguiseObjT"]) ||
    _0x5d86b8["superClass"]["prototype"]["basicDrawSkinImg"]["call"](this);
};
_0x5d86b8["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"] && this["flag_flying"]) {
    var _0x5b4dbe = 0x1f4 / 0x154;
    if (this["flag_flying"] && !this["flag_isGrabbed"]) {
      _0x5cf09b["save"]();
      var _0x48918a = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        _0x48918a = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x48918a, 0.5, 0.3, 0x2),
        _0x3bc778 = _0x16cb24(this["getWing"]("macaw", 0x1, !0x0));
      if (_0x3bc778) {
        _0x5cf09b["save"]();
        var _0x4f5d1e = -(-0.2 + _0x48918a) * _0x52a3b5(0x5a),
          _0x7f74e0 = 0.8 * this["rad"];
        _0x5cf09b["rotate"](_0x52a3b5(0x2d) + _0x4f5d1e);
        var _0x4f5d1e = this["rad"],
          _0x56efb8 = 1.24 * _0x7f74e0,
          _0x7f74e0 = 2.5 * _0x7f74e0;
        _0x5cf09b["drawImage"](
          _0x3bc778,
          0x0 + -0.2 * _0x56efb8,
          _0x4f5d1e + -1.7 * _0x7f74e0,
          _0x56efb8,
          _0x7f74e0,
        );
        _0x5cf09b["restore"]();
      }
      if ((_0x3bc778 = _0x16cb24(this["getWing"]("macaw", 0x2, !0x0))))
        (_0x5cf09b["save"](),
          (_0x4f5d1e = -(-0.2 + _0x48918a) * _0x52a3b5(-0x5a)),
          (_0x7f74e0 = 0.8 * this["rad"]),
          _0x5cf09b["rotate"](_0x52a3b5(-0x2d) + _0x4f5d1e),
          (_0x4f5d1e = this["rad"]),
          (_0x56efb8 = 1.24 * _0x7f74e0),
          (_0x7f74e0 *= 2.5),
          _0x5cf09b["drawImage"](
            _0x3bc778,
            0x0 + -0.8 * _0x56efb8,
            _0x4f5d1e + -1.7 * _0x7f74e0,
            _0x56efb8,
            _0x7f74e0,
          ),
          _0x5cf09b["restore"]());
      _0x5cf09b["restore"]();
    }
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x48918a = _0x16cb24(this["getHead"]("macaw", !0x0))) &&
      (_0x5cf09b["save"](),
      (_0x7f74e0 = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x48918a,
        -_0x7f74e0 * _0x5b4dbe,
        (-_0x7f74e0 + 0.1 * _0x7f74e0) * _0x5b4dbe,
        0x2 * _0x7f74e0 * _0x5b4dbe,
        0x2 * _0x7f74e0 * _0x5b4dbe,
      ),
      _0x5cf09b["restore"]());
  }
};
_0x5d86b8["prototype"]["readCustomData_onUpdate"] = function (_0x236060) {
  _0x5d86b8["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x236060,
  );
  if (this["flag_usingAbility"])
    if (this["flag_flying"])
      this["flag_usingAbility"] ||
        null == this["octoDrawObj"] ||
        ((this["octoDrawObj"] = null), (this["octoDisguiseObjT"] = 0x0));
    else {
      var _0x546090 = _0x236060["readUInt16"]();
      _0x236060 = _0x236060["readUInt8"]();
      if (0x0 < _0x546090 && this["octoDisguiseObjT"] != _0x546090) {
        var _0xf57179 = _0x30ffd8["createGameObjOfOType"](
          cNum_rightClick,
          _0x546090,
        );
        _0xf57179["animalType"] = _0x546090;
        _0xf57179["animalSpecies"] = _0x236060;
        _0xf57179["rad"] = _0xf57179["oRad"] = _0xf57179["nRad"] = this["rad"];
        _0xf57179["curBiome"] = this["curBiome"];
        _0xf57179["hp"] = 0x5 + 0x32 * Math["random"]();
        this["octoDrawObj"] = _0xf57179;
        this["octoDisguiseObjT"] = _0x546090;
      }
    }
};
_0x5d86b8["prototype"]["octoDisguiseObjT"] = 0x0;
_0x5d86b8["prototype"]["drawHealthBar"] = function () {
  this["flag_usingAbility"] &&
    !this["flag_flying"] &&
    null != this["octoDrawObj"] &&
    ((this["octoDrawObj"]["curBiome"] = this["curBiome"]),
    (this["hpPer_n"] = 0x1),
    (this["hpPer"] = this["octoDrawObj"]["hp"]),
    (this["hpBarA"] = 0x1));
  _0x5cf09b["save"]();
  this["hpBarA"] +=
    0.04 * ((_0x2d5a16 < this["hpBarTimeoutT"] ? 0x1 : 0x0) - this["hpBarA"]);
  if (0.001 < this["hpBarA"]) {
    this["hpPer"] += 0.1 * (this["hpPer_n"] - this["hpPer"]);
    var _0x59d48c = Math["max"](0x1, this["rad"] / 0x19),
      _0x3fd4f2 = 0x14 * _0x59d48c,
      _0x1dc60b = 0x5 * _0x59d48c,
      _0x59d48c = -this["rad"] - 0xa * _0x59d48c;
    _0x5cf09b["globalAlpha"] *= this["hpBarA"];
    _0x5cf09b["fillStyle"] = "rgba(0,0,0,0.35)";
    _0x5cf09b["fillRect"](
      0x0 - _0x3fd4f2 / 0x2,
      _0x59d48c - _0x1dc60b / 0x2,
      _0x3fd4f2,
      _0x1dc60b,
    );
    _0x5cf09b["fillStyle"] = "#16D729";
    var _0x3a1670 = (this["hpPer"] / 0x64) * _0x3fd4f2;
    this["flag_usingAbility"] &&
      this["octoIsAnimal"] &&
      (_0x3a1670 = 0.25 * _0x3fd4f2);
    _0x5cf09b["fillRect"](
      0x0 - _0x3fd4f2 / 0x2,
      _0x59d48c - _0x1dc60b / 0x2,
      _0x3a1670,
      _0x1dc60b,
    );
  }
  _0x5cf09b["restore"]();
};
_0x5d86b8["prototype"]["drawOnTopOfSkinImg"] = function () {
  _0x5d86b8["superClass"]["prototype"]["drawOnTopOfSkinImg"]["call"](this);
  this["flag_usingAbility"] &&
    !this["flag_flying"] &&
    null != this["octoDrawObj"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["globalAlpha"] = 0x1),
    (this["octoDrawObj"]["rad"] = this["rad"]),
    this["octoDrawObj"]["draw"](),
    _0x5cf09b["restore"]());
};
function _0x5d86b8() {
  _0x5d86b8["superClass"]["call"](this, cNum_rightClick);
}
window["Macaw"] = _0x5d86b8;
_0x30ffd8["setCustomClassForGameObjType"](_0x5d86b8, cNum_rightClick, a_macaw);
_0x589c0f = _0x26202f;
_0x332aab["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x332aab["prototype"]["constructor"] = _0x332aab;
_0x332aab["superClass"] = _0x589c0f;
_0x332aab["prototype"]["getSkinName"] = function () {
  return (
    "flamingo/flamingo" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x332aab["prototype"]["animalInfo"] = function () {
  var _0x1cc8b4 = {
    aniName: "Flamingo",
    aniCol: "#FF9000",
    skinName: "flamingo/flamingo",
  };
  _0x1cc8b4["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x1cc8b4["aniName"] +
    "!\nHold W in water to search for food underwater.\n(Tip: Any nearby underwater animals will get surfaced by the flamingo!)";
  return _0x1cc8b4;
};
_0x332aab["prototype"]["getWing"] = function (_0x58f7b0, _0x1d2992, _0x5d72a9) {
  return (
    "skins/" +
    _0x58f7b0 +
    (_0x5d72a9 ? "/pink" : "") +
    "/" +
    (_0x58f7b0 + "_wing" + _0x1d2992 + ".png")
  );
};
_0x332aab["prototype"]["getHead"] = function (_0x3761b1, _0x5e1a18) {
  return (
    "skins/" +
    _0x3761b1 +
    (_0x5e1a18 ? "/pink" : "") +
    "/" +
    (_0x3761b1 + "_head.png")
  );
};
_0x332aab["prototype"]["basicDrawSkinImg"] = function () {
  _0x332aab["superClass"]["prototype"]["basicDrawSkinImg"]["call"](this);
  if (!this["flag_underWater"] && 0x0 < this["id"]) {
    var _0xe23552 = this["skinScale"],
      _0x13f741 = this["skinRad"],
      _0x167e9c = _0x16cb24(
        "skins/flamingo/pink/flamingo" +
          (0x0 == this["specType"] ? "" : this["specType"]) +
          ".png",
      );
    _0x167e9c &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = this["colorPerc"]),
      _0x5cf09b["drawImage"](
        _0x167e9c,
        -_0x13f741 * _0xe23552,
        -_0x13f741 * _0xe23552,
        0x2 * _0x13f741 * _0xe23552,
        0x2 * _0x13f741 * _0xe23552,
      ),
      _0x5cf09b["restore"]());
  }
};
_0x332aab["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x36f1ad = 0x1f4 / 0x154;
    _0x5cf09b["save"]();
    var _0x1c4f2b = this["flag_flying"] ? 0x2d : 0x2f,
      _0x113a34 = this["flag_flying"] ? 0x5a : 0x2d,
      _0x3a0d89 = this["flag_flying"] ? 0.2 : 0.01,
      _0x505950 = this["flag_flying"] ? 2.5 : 0x2,
      _0x37ae18 = this["flag_flying"] ? 0x2 : 2.5,
      _0x3b3256 = this["flag_flying"] ? 0.5 : 1.2,
      _0x353af8 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x3b3256 = _0x525408
        ? this["birdNoAnimationFlyWingAngle"]
        : _0x1e0ff5(_0x353af8, _0x3b3256, 0.3, 0x2),
      _0x353af8 = _0x16cb24(this["getWing"]("flamingo", 0x1, !0x1)),
      _0x5007eb = _0x16cb24(this["getWing"]("flamingo", 0x1, !0x0));
    if (_0x353af8) {
      _0x5cf09b["save"]();
      var _0x521e6c = -(-_0x3a0d89 + _0x3b3256) * _0x52a3b5(_0x113a34),
        _0x570146 = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(_0x1c4f2b) + _0x521e6c);
      var _0x521e6c = 0x0,
        _0x5aef72 = this["rad"],
        _0x400df3 = _0x570146 * _0x37ae18 * 0.62,
        _0x570146 = _0x570146 * _0x505950,
        _0x2a7989 = 0.2,
        _0x3af3cd = 1.7;
      _0x5cf09b["drawImage"](
        _0x353af8,
        _0x521e6c + _0x400df3 * -_0x2a7989,
        _0x5aef72 + _0x570146 * -_0x3af3cd,
        _0x400df3,
        _0x570146,
      );
      _0x5cf09b["globalAlpha"] = this["colorPerc"];
      _0x5cf09b["drawImage"](
        _0x5007eb,
        _0x521e6c + _0x400df3 * -_0x2a7989,
        _0x5aef72 + _0x570146 * -_0x3af3cd,
        _0x400df3,
        _0x570146,
      );
      _0x5cf09b["restore"]();
    }
    _0x353af8 = _0x16cb24(this["getWing"]("flamingo", 0x2, !0x1));
    _0x5007eb = _0x16cb24(this["getWing"]("flamingo", 0x2, !0x0));
    _0x353af8 &&
      (_0x5cf09b["save"](),
      (_0x521e6c = -(-_0x3a0d89 + _0x3b3256) * _0x52a3b5(-_0x113a34)),
      (_0x570146 = 0.8 * this["rad"]),
      _0x5cf09b["rotate"](_0x52a3b5(-_0x1c4f2b) + _0x521e6c),
      (_0x521e6c = 0x0),
      (_0x5aef72 = this["rad"]),
      (_0x400df3 = _0x570146 * _0x37ae18 * 0.62),
      (_0x570146 *= _0x505950),
      (_0x2a7989 = 0.8),
      (_0x3af3cd = 1.7),
      _0x5cf09b["drawImage"](
        _0x353af8,
        _0x521e6c + _0x400df3 * -_0x2a7989,
        _0x5aef72 + _0x570146 * -_0x3af3cd,
        _0x400df3,
        _0x570146,
      ),
      (_0x5cf09b["globalAlpha"] = this["colorPerc"]),
      _0x5cf09b["drawImage"](
        _0x5007eb,
        _0x521e6c + _0x400df3 * -_0x2a7989,
        _0x5aef72 + _0x570146 * -_0x3af3cd,
        _0x400df3,
        _0x570146,
      ),
      _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
    0x1 == this["specType"] &&
      ((_0x1c4f2b = _0x16cb24(this["getHead"]("flamingo", !0x1))),
      (_0x113a34 = _0x16cb24(this["getHead"]("flamingo", !0x0))),
      _0x1c4f2b &&
        (_0x5cf09b["save"](),
        (_0x570146 = this["rad"]),
        _0x5cf09b["drawImage"](
          _0x1c4f2b,
          -_0x570146 * _0x36f1ad,
          (-_0x570146 + 0.1 * _0x570146) * _0x36f1ad,
          0x2 * _0x570146 * _0x36f1ad,
          0x2 * _0x570146 * _0x36f1ad,
        ),
        (_0x5cf09b["globalAlpha"] = this["colorPerc"]),
        _0x5cf09b["drawImage"](
          _0x113a34,
          -_0x570146 * _0x36f1ad,
          (-_0x570146 + 0.1 * _0x570146) * _0x36f1ad,
          0x2 * _0x570146 * _0x36f1ad,
          0x2 * _0x570146 * _0x36f1ad,
        ),
        _0x5cf09b["restore"]()));
  }
};
_0x332aab["prototype"]["drawUnderSkinImgOutline"] = function () {
  _0x332aab["superClass"]["prototype"]["drawUnderSkinImgOutline"]["call"](this);
  if (this["flag_usingAbility"] && !this["flag_flying"]) {
    var _0x2195d6 =
      0.5 *
      Math["sin"](
        ((0x2 * Math["PI"]) / 1.5) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
      );
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] *= 0.8;
    _0x2da197(
      0x0,
      this["rad"] * (0.9 + 0.12 * _0x2195d6),
      0.3 * this["rad"],
      "#2c84ff",
    );
    _0x2da197(
      0x0,
      0.3 * -this["rad"],
      this["rad"] * (1.05 + 0.09 * _0x2195d6),
      "#4668ff",
    );
    _0x5cf09b["restore"]();
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] = 0x1;
    _0x5cf09b["fillStyle"] = "#4E71C3";
    var _0x188d8e = 0.1 * this["rad"];
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      -0.3 * this["rad"],
      1.2 * this["rad"],
      Math["max"](0x0, _0x188d8e + _0x2195d6),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.2 * this["rad"],
      1.5 * this["rad"],
      Math["max"](0x0, _0x188d8e - _0x2195d6),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.3 * this["rad"],
      1.2 * this["rad"],
      Math["max"](0x0, _0x188d8e + _0x2195d6),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      -0.2 * this["rad"],
      1.5 * this["rad"],
      Math["max"](0x0, _0x188d8e - _0x2195d6),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["restore"]();
  }
};
_0x332aab["prototype"]["readCustomData_onNewlyVisible"] = function (_0x9d7731) {
  _0x332aab["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x9d7731,
  );
  this["colorPerc"] = _0x9d7731["readUInt8"]() / 0x64;
};
_0x332aab["prototype"]["readCustomData_onUpdate"] = function (_0x196a2c) {
  _0x332aab["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x196a2c,
  );
  this["colorPerc"] = _0x196a2c["readUInt8"]() / 0x64;
};
function _0x332aab() {
  _0x332aab["superClass"]["call"](this, cNum_rightClick);
}
window["Flamingo"] = _0x332aab;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x332aab,
  cNum_rightClick,
  a_flamingo,
);
_0x589c0f = _0x26202f;
_0x1847b9["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1847b9["prototype"]["constructor"] = _0x1847b9;
_0x1847b9["superClass"] = _0x589c0f;
_0x1847b9["prototype"]["getSkinName"] = function () {
  return (
    "cassowary/cassowary" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x1847b9["prototype"]["animalInfo"] = function () {
  var _0x536ead = {
    aniName: "Cassowary",
    aniCol: "#FF9000",
    skinName: "cassowary/cassowary",
  };
  _0x536ead["upgradeText"] =
    "UPGRADED to " +
    _0x536ead["aniName"] +
    "!\nHold W to charge up a kick, the longer you hold, the more powerful it is!";
  return _0x536ead;
};
function _0x1847b9() {
  _0x1847b9["superClass"]["call"](this, cNum_rightClick);
}
window["Cassowary"] = _0x1847b9;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1847b9,
  cNum_rightClick,
  a_cassowary,
);
_0x589c0f = _0x26202f;
_0x46290f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x46290f["prototype"]["constructor"] = _0x46290f;
_0x46290f["superClass"] = _0x589c0f;
_0x46290f["prototype"]["getSkinName"] = function () {
  return "chicken/chicken" + (0x0 == this["specType"] ? "" : this["specType"]);
};
_0x46290f["prototype"]["animalInfo"] = function () {
  var _0x562097 = {
    aniName: "Chicken",
    aniCol: "#FF9000",
    skinName: "chicken/chicken",
  };
  _0x562097["upgradeText"] = "UPGRADED to " + _0x562097["aniName"] + "!";
  return _0x562097;
};
function _0x46290f() {
  _0x46290f["superClass"]["call"](this, cNum_rightClick);
}
_0x46290f["prototype"]["drawSkinCustomization"] = function () {
  var _0x19a11f = 0x1f4 / 0x154;
  if (this["flag_usingAbility"]) {
    _0x5cf09b["save"]();
    var _0x3ca420 = _0x1e0ff5(
        (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        0.3,
        0x1,
        0x2,
      ),
      _0x32e5dc = _0x16cb24(this["getWing"]("chicken", 0x1, !0x1));
    if (_0x32e5dc) {
      _0x5cf09b["save"]();
      var _0x36d44c = -(-0.2 + _0x3ca420) * _0x52a3b5(0xf),
        _0x5d73fd = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(0xf) + _0x36d44c);
      var _0x36d44c = this["rad"],
        _0x23a922 = 1.4 * _0x5d73fd,
        _0x5d73fd = 2.2 * _0x5d73fd;
      _0x5cf09b["drawImage"](
        _0x32e5dc,
        0x0 + -0x0 * _0x23a922,
        _0x36d44c + -1.5 * _0x5d73fd,
        _0x23a922,
        _0x5d73fd,
      );
      _0x5cf09b["restore"]();
    }
    if ((_0x32e5dc = _0x16cb24(this["getWing"]("chicken", 0x2, !0x1))))
      (_0x5cf09b["save"](),
        (_0x36d44c = -(-0.2 + _0x3ca420) * _0x52a3b5(-0xf)),
        (_0x5d73fd = 0.8 * this["rad"]),
        _0x5cf09b["rotate"](_0x52a3b5(-0xf) + _0x36d44c),
        (_0x36d44c = this["rad"]),
        (_0x23a922 = 1.4 * _0x5d73fd),
        (_0x5d73fd *= 2.2),
        _0x5cf09b["drawImage"](
          _0x32e5dc,
          0x0 + -0x1 * _0x23a922,
          _0x36d44c + -1.5 * _0x5d73fd,
          _0x23a922,
          _0x5d73fd,
        ),
        _0x5cf09b["restore"]());
    if ((_0x3ca420 = _0x16cb24(this["getHead"]("chicken", !0x1))))
      (_0x5cf09b["save"](),
        (_0x5d73fd = 0x1 * this["rad"]),
        _0x5cf09b["drawImage"](
          _0x3ca420,
          -_0x5d73fd * _0x19a11f,
          -_0x5d73fd + 0.1 * -this["rad"] * _0x19a11f,
          0x2 * _0x5d73fd * _0x19a11f,
          0x2 * _0x5d73fd * _0x19a11f,
        ),
        _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
  }
};
window["Chicken"] = _0x46290f;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x46290f,
  cNum_rightClick,
  a_chicken,
);
_0x589c0f = _0x26202f;
_0x27fb7a["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x27fb7a["prototype"]["constructor"] = _0x27fb7a;
_0x27fb7a["superClass"] = _0x589c0f;
_0x27fb7a["prototype"]["animalInfo"] = function () {
  var _0x31f687 = {
    aniName: "Woodpecker",
    aniCol: "#FF9000",
    skinName: "woodpecker/woodpecker",
  };
  _0x31f687["upgradeText"] =
    "UPGRADED to " +
    _0x31f687["aniName"] +
    "!\nHold W to Peck other animals,\n or (Hint: Use ability on hills to fly)";
  return _0x31f687;
};
_0x27fb7a["prototype"]["getSkinName"] = function () {
  return (
    "woodpecker/woodpecker" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x27fb7a["prototype"]["getHead"] = function (_0x167873, _0x35241f) {
  var _0xeac17 =
    "skins/" +
    (_0x35241f ? this["getSpeciesPath"](_0x167873) + "/" : _0x167873 + "/");
  return (_0xeac17 +=
    _0x167873 +
    "_head" +
    (!this["flag_flying"] && this["flag_usingAbility"] ? "1" : "") +
    ".png");
};
_0x27fb7a["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x4e307f = 0x1f4 / 0x154;
    _0x5cf09b["save"]();
    var _0x5314d2 = this["flag_flying"] ? 0x2d : 0x2f,
      _0x2b5e77 = this["flag_flying"] ? 0x5a : 0x2d,
      _0x54877f = this["flag_flying"] ? 0.2 : 0.01,
      _0x4dca5e = this["flag_flying"] ? 2.5 : 0x2,
      _0x9545ab = this["flag_flying"] ? 2.2 : 2.5,
      _0x331e21 = this["flag_flying"] ? 0.5 : 0.3,
      _0x3969bf = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x331e21 = _0x525408
        ? this["birdNoAnimationFlyWingAngle"]
        : _0x1e0ff5(_0x3969bf, _0x331e21, 0.3, 0x2),
      _0x5bbd9f = _0x16cb24(this["getWing"]("woodpecker", 0x1, !0x1));
    if (_0x5bbd9f) {
      _0x5cf09b["save"]();
      var _0x274c0c = -(-_0x54877f + _0x331e21) * _0x52a3b5(_0x2b5e77),
        _0x1cb6f1 = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(_0x5314d2) + _0x274c0c);
      var _0x274c0c = this["rad"],
        _0x5e4747 = _0x1cb6f1 * _0x9545ab * 0.62,
        _0x1cb6f1 = _0x1cb6f1 * _0x4dca5e;
      _0x5cf09b["drawImage"](
        _0x5bbd9f,
        0x0 + -0.2 * _0x5e4747,
        _0x274c0c + -1.7 * _0x1cb6f1,
        _0x5e4747,
        _0x1cb6f1,
      );
      _0x5cf09b["restore"]();
    }
    if ((_0x5bbd9f = _0x16cb24(this["getWing"]("woodpecker", 0x2, !0x1))))
      (_0x5cf09b["save"](),
        (_0x274c0c = -(-_0x54877f + _0x331e21) * _0x52a3b5(-_0x2b5e77)),
        (_0x1cb6f1 = 0.8 * this["rad"]),
        _0x5cf09b["rotate"](_0x52a3b5(-_0x5314d2) + _0x274c0c),
        (_0x274c0c = this["rad"]),
        (_0x5e4747 = _0x1cb6f1 * _0x9545ab * 0.62),
        (_0x1cb6f1 *= _0x4dca5e),
        _0x5cf09b["drawImage"](
          _0x5bbd9f,
          0x0 + -0.8 * _0x5e4747,
          _0x274c0c + -1.7 * _0x1cb6f1,
          _0x5e4747,
          _0x1cb6f1,
        ),
        _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x5314d2 = _0x16cb24(this["getHead"]("woodpecker", !0x1))) &&
      ((_0x331e21 = 0x0),
      this["flag_flying"] ||
        (_0x331e21 = _0x525408
          ? this["birdNoAnimationFlyWingAngle"]
          : _0x1e0ff5(_0x3969bf, 0.18, 0x3, 0x2)),
      _0x5cf09b["save"](),
      (_0x1cb6f1 = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x5314d2,
        -_0x1cb6f1 * _0x4e307f,
        (-_0x1cb6f1 + 0.1 * _0x1cb6f1) * _0x4e307f + _0x331e21,
        0x2 * _0x1cb6f1 * _0x4e307f,
        0x2 * _0x1cb6f1 * _0x4e307f,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x27fb7a() {
  _0x27fb7a["superClass"]["call"](this, cNum_rightClick);
}
window["Woodpecker"] = _0x27fb7a;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x27fb7a,
  cNum_rightClick,
  a_woodpecker,
);
_0x589c0f = _0x26202f;
_0x16f917["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x16f917["prototype"]["constructor"] = _0x16f917;
_0x16f917["superClass"] = _0x589c0f;
_0x16f917["prototype"]["updateZ"] = function () {
  this["z"] =
    this["flag_usingAbility"] && this["flag_flying"]
      ? 0x186a0 + this["rad"]
      : 0x3e8 + this["rad"];
};
_0x16f917["prototype"]["animalInfo"] = function () {
  var _0x1f7f6a = {
    aniName: "Peacock",
    aniCol: "#FF9000",
    skinName: "peacock/peacock",
  };
  _0x1f7f6a["upgradeText"] =
    "UPGRADED to " +
    _0x1f7f6a["aniName"] +
    "!\nHold W to hypnotize prey: prey gets pulled in, predtors pushed!. \nHint:Start the ability on a hill to fly!. ";
  return _0x1f7f6a;
};
_0x16f917["prototype"]["getSkinName"] = function () {
  return this["flag_usingAbility"]
    ? this["flag_flying"]
      ? "peacock/peacock_flying_tail"
      : "peacock/tail3"
    : "peacock/tail1";
};
_0x16f917["prototype"]["basicDrawSkinImg"] = function () {
  this["setSkinScale"]();
  var _0x2d6500 = this["skinRad"];
  if (this["loadedSkinImg"]) {
    if (this["flag_usingAbility"])
      _0x5cf09b["drawImage"](
        this["loadedSkinImg"],
        -_0x2d6500 * this["skinScale"],
        1.75 * -_0x2d6500 * this["skinScale"],
        0x2 * _0x2d6500 * this["skinScale"],
        2.5 * _0x2d6500 * this["skinScale"],
      );
    else {
      _0x5cf09b["drawImage"](
        this["loadedSkinImg"],
        -_0x2d6500 * this["skinScale"],
        1.25 * -_0x2d6500 * this["skinScale"],
        0x2 * _0x2d6500 * this["skinScale"],
        0x2 * _0x2d6500 * this["skinScale"],
      );
      var _0x33acd6 = _0x16cb24("skins/peacock/peacock_top.png");
      _0x33acd6 &&
        _0x5cf09b["drawImage"](
          _0x33acd6,
          -_0x2d6500 * this["skinScale"],
          -_0x2d6500 * this["skinScale"],
          0x2 * _0x2d6500 * this["skinScale"],
          0x2 * _0x2d6500 * this["skinScale"],
        );
    }
  } else
    ((_0x5cf09b["fillStyle"] = this["skinNotLoadedColor"]),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - this["outlineW"]),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"]());
};
_0x16f917["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    if (!this["flag_flying"]) {
      _0x5cf09b["save"]();
      var _0x4791ba = this["rad"],
        _0x28dbd9 = _0x16cb24("skins/peacock/peacock_ability.png");
      _0x28dbd9 &&
        _0x5cf09b["drawImage"](
          _0x28dbd9,
          -_0x4791ba * this["skinScale"] * 0x2,
          -_0x4791ba * this["skinScale"] * 0x3 + 0.4 * _0x4791ba,
          0x2 * _0x4791ba * this["skinScale"] * 0x2,
          0x3 * _0x4791ba * this["skinScale"],
        );
      _0x5cf09b["restore"]();
    }
    _0x28dbd9 = 0x1f4 / 0x154;
    _0x5cf09b["save"]();
    var _0x34ff7b = this["flag_flying"] ? 0x2d : 0x14,
      _0x2e66e1 = this["flag_flying"] ? 0x5a : 0x2d,
      _0x14d0bc = this["flag_flying"] ? 0.2 : 0.01,
      _0x23e5c6 = this["flag_flying"] ? 2.5 : 0x2,
      _0x291552 = this["flag_flying"] ? 2.5 : 0x2,
      _0x3c27d1 = this["flag_flying"] ? 0x0 : -0.4,
      _0x1fe0ab = this["flag_flying"] ? 0x0 : -0.2,
      _0x4791ba = this["flag_flying"] ? 0.5 : 1.2,
      _0x160882 = this["flag_flying"] ? 0.3 : 0.1,
      _0x339f47 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x160882 = _0x525408
        ? this["birdNoAnimationFlyWingAngle"]
        : _0x1e0ff5(_0x339f47, _0x4791ba, _0x160882, 0x2);
    if ((_0x339f47 = _0x16cb24(this["getWing"]("peacock", 0x1, !0x1)))) {
      _0x5cf09b["save"]();
      var _0x43d839 = -(-_0x14d0bc + _0x160882) * _0x52a3b5(_0x2e66e1),
        _0x4791ba = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(_0x34ff7b) + _0x43d839);
      var _0x43d839 = this["rad"],
        _0x1f2c07 = _0x4791ba * _0x291552 * 0.62,
        _0x4791ba = _0x4791ba * _0x23e5c6;
      _0x5cf09b["drawImage"](
        _0x339f47,
        0x0 + _0x1f2c07 * -(0.2 + _0x3c27d1),
        _0x43d839 + _0x4791ba * -(1.7 + _0x1fe0ab),
        _0x1f2c07,
        _0x4791ba,
      );
      _0x5cf09b["restore"]();
    }
    if ((_0x339f47 = _0x16cb24(this["getWing"]("peacock", 0x2, !0x1))))
      (_0x5cf09b["save"](),
        (_0x43d839 = -(-_0x14d0bc + _0x160882) * _0x52a3b5(-_0x2e66e1)),
        (_0x4791ba = 0.8 * this["rad"]),
        _0x5cf09b["rotate"](_0x52a3b5(-_0x34ff7b) + _0x43d839),
        (_0x43d839 = this["rad"]),
        (_0x1f2c07 = _0x4791ba * _0x291552 * 0.62),
        (_0x4791ba *= _0x23e5c6),
        _0x5cf09b["drawImage"](
          _0x339f47,
          0x0 + _0x1f2c07 * -(0.8 - _0x3c27d1),
          _0x43d839 + _0x4791ba * -(1.7 + _0x1fe0ab),
          _0x1f2c07,
          _0x4791ba,
        ),
        _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
    0x1 == this["specType"] &&
      (_0x34ff7b = _0x16cb24(this["getHead"]("peacock", !0x1))) &&
      (_0x5cf09b["save"](),
      (_0x4791ba = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x34ff7b,
        -_0x4791ba * _0x28dbd9,
        (-_0x4791ba + 0.1 * _0x4791ba) * _0x28dbd9,
        0x2 * _0x4791ba * _0x28dbd9,
        0x2 * _0x4791ba * _0x28dbd9,
      ),
      _0x5cf09b["restore"]());
  }
};
_0x16f917["prototype"]["drawUnderSkinImgOutline"] = function () {
  _0x16f917["superClass"]["prototype"]["drawUnderSkinImgOutline"]["call"](this);
};
function _0x16f917() {
  _0x16f917["superClass"]["call"](this, cNum_rightClick);
}
window["Peacock"] = _0x16f917;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x16f917,
  cNum_rightClick,
  a_peacock,
);
_0x589c0f = _0x26202f;
_0x409976["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x409976["prototype"]["constructor"] = _0x409976;
_0x409976["superClass"] = _0x589c0f;
_0x409976["prototype"]["updateZ"] = function () {
  this["z"] = (this["flag_usingAbility"] ? 0x64 : 0x0) + this["rad"];
  this["flag_canClimbHill"]
    ? (this["z"] += 0x3e8)
    : this["flag_eff_tossedInAir"] && (this["z"] = 0x4b0 + this["rad"]);
};
_0x409976["prototype"]["animalInfo"] = function () {
  var _0x1c1238 = {
    aniName: "Gazelle",
    aniCol: "#FF9000",
    skinName: "desert/gazelle/gazelle",
  };
  _0x1c1238["upgradeText"] =
    "UPGRADED to " +
    _0x1c1238["aniName"] +
    "!\nHold 'W' to Jump High through everything.";
  return _0x1c1238;
};
_0x409976["prototype"]["moveF"] = 0.08;
_0x409976["prototype"]["jumpAnim"] = null;
_0x409976["prototype"]["frame"] = 0x0;
_0x409976["prototype"]["drawUnderSkinImg"] = function () {
  if (this["flag_usingAbility"]) {
    null == this["jumpAnim"] &&
      ((this["jumpAnim"] = new _0x26a788(this, 0.5, _0x26a788["halfWave"])),
      (this["jumpAnim"]["keepLastFrame"] = !0x0),
      (this["jumpAnim"]["loop"] = !0x0),
      (this["jumpAnim"]["onFrameEntered"] = function (_0x294267) {
        this["forObj"]["frame"] = _0x294267;
      }),
      (this["jumpAnim"]["onStop"] = function () {}));
    null != this["jumpAnim"] && this["jumpAnim"]["run"]();
    var _0x52ba30 = this["rad"] - this["outlineW"],
      _0x19b142 = 0x1f4 / 0x154;
    this["setSkinScale"]();
    var _0x2e80e1 = _0x16cb24("skins/desert/gazelle/legs0.png"),
      _0xcd98b5 = _0x16cb24("skins/desert/gazelle/legs1.png");
    _0x2e80e1 &&
      _0xcd98b5 &&
      ((_0x19b142 =
        this["skinScale"] + 0.15 * this["skinScale"] * this["frame"]),
      (_0x52ba30 = this["skinRad"]),
      0x0 == this["specType"]
        ? (_0x5cf09b["drawImage"](
            _0x2e80e1,
            -_0x52ba30 * _0x19b142,
            -_0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
          ),
          _0x5cf09b["drawImage"](
            _0xcd98b5,
            -_0x52ba30 * _0x19b142,
            (-_0x52ba30 - _0x52ba30 * this["moveF"] * this["frame"]) *
              _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
          ))
        : (_0x5cf09b["drawImage"](
            _0xcd98b5,
            -_0x52ba30 * _0x19b142,
            -_0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
          ),
          _0x5cf09b["drawImage"](
            _0x2e80e1,
            -_0x52ba30 * _0x19b142,
            (-_0x52ba30 + _0x52ba30 * this["moveF"] * this["frame"]) *
              _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
            0x2 * _0x52ba30 * _0x19b142,
          )));
  } else this["jumpAnim"] = null;
};
_0x409976["prototype"]["getSkinName"] = function () {
  return "desert/gazelle/gazelle";
};
function _0x409976() {
  _0x409976["superClass"]["call"](this, cNum_rightClick);
}
window["Gazelle"] = _0x409976;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x409976,
  cNum_rightClick,
  a_gazelle,
);
_0x589c0f = _0x26202f;
_0x57ebef["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x57ebef["prototype"]["constructor"] = _0x57ebef;
_0x57ebef["superClass"] = _0x589c0f;
_0x57ebef["prototype"]["animalInfo"] = function () {
  var _0x158582 = {
    aniName: "Armadillo",
    aniCol: "#FF9000",
    skinName: "desert/armadillo/armadillo",
  };
  _0x158582["upgradeText"] =
    "UPGRADED to " +
    _0x158582["aniName"] +
    "!\nHold 'W' to roll through everything. \nCarefully, try eating mangoes around venus flytraps!";
  return _0x158582;
};
_0x57ebef["prototype"]["getSkinName"] = function () {
  return (
    "/desert/armadillo/armadillo" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x57ebef["prototype"]["drawUnderSkinTail"] = function (_0x1612dd) {
  this["flag_usingAbility"] ||
    _0x57ebef["superClass"]["prototype"]["drawUnderSkinTail"]["call"](
      this,
      _0x1612dd,
    );
};
_0x57ebef["prototype"]["drawAnimalUnderSkinCircle"] = function (_0x3bf18b) {
  this["flag_usingAbility"] ||
    _0x57ebef["superClass"]["prototype"]["drawAnimalUnderSkinCircle"]["call"](
      this,
      _0x3bf18b,
    );
};
_0x57ebef["prototype"]["basicDrawSkinImg"] = function () {
  if (this["flag_usingAbility"]) {
    this["setSkinScale"]();
    this["frameNumber"] = Math["trunc"](_0x2d5a16 / 0x78) % 0x6;
    var _0x17f2b0 = _0x16cb24(
      "skins/desert/armadillo/armadillo" + this["frameNumber"] + ".png",
    );
    if (_0x17f2b0) {
      var _0x1ebc50 = this["skinScale"],
        _0x5904a8 = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0x17f2b0,
        -_0x5904a8 * _0x1ebc50,
        -_0x5904a8 * _0x1ebc50,
        0x2 * _0x5904a8 * _0x1ebc50,
        0x2 * _0x5904a8 * _0x1ebc50,
      );
    }
  } else _0x57ebef["superClass"]["prototype"]["basicDrawSkinImg"]["call"](this);
};
function _0x57ebef() {
  _0x57ebef["superClass"]["call"](this, cNum_rightClick);
}
window["Armadillo"] = _0x57ebef;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x57ebef,
  cNum_rightClick,
  a_armadillo,
);
_0x589c0f = _0x26202f;
_0x2018e3["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2018e3["prototype"]["constructor"] = _0x2018e3;
_0x2018e3["superClass"] = _0x589c0f;
_0x2018e3["prototype"]["animalInfo"] = function () {
  var _0x3cde6e = {
    aniName: "Kangaroo Rat",
    aniCol: "#FF9000",
    skinName: "desert/kangaroorat/kangaroorat",
  };
  _0x3cde6e["upgradeText"] = "UPGRADED to " + _0x3cde6e["aniName"] + "!\n.";
  return _0x3cde6e;
};
_0x2018e3["prototype"]["getSkinName"] = function () {
  return (
    "desert/kangaroorat/kangaroorat" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x2018e3["prototype"]["flapStart"] = 0x0;
_0x2018e3["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    var _0x46ed79 = _0x16cb24("skins/desert/kangaroorat/tail.png");
    if (_0x46ed79) {
      var _0x5b31ce = 1.5 * this["skinScale"],
        _0x47407b = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0x46ed79,
        -_0x47407b * _0x5b31ce,
        (-_0x47407b + 0.03 * _0x47407b) * _0x5b31ce,
        0x2 * _0x47407b * _0x5b31ce,
        0x2 * _0x47407b * _0x5b31ce,
      );
    }
  }
};
function _0x2018e3() {
  _0x2018e3["superClass"]["call"](this, cNum_rightClick);
}
window["KangarooRat"] = _0x2018e3;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x2018e3,
  cNum_rightClick,
  a_kangarooRat,
);
_0x589c0f = _0x26202f;
_0x43c02d["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x43c02d["prototype"]["constructor"] = _0x43c02d;
_0x43c02d["superClass"] = _0x589c0f;
_0x43c02d["prototype"]["animalInfo"] = function () {
  var _0x4f4c06 = {
    aniName: "Desert Chipmunk",
    aniCol: "#FF9000",
    skinName: "desert/chipmunk/chipmunk",
  };
  _0x4f4c06["upgradeText"] =
    "UPGRADED to " +
    _0x4f4c06["aniName"] +
    "!\n Press W to Spit food to boost yourself!";
  return _0x4f4c06;
};
_0x43c02d["prototype"]["getSkinName"] = function () {
  return (
    "desert/chipmunk/chipmunk" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
function _0x43c02d() {
  _0x43c02d["superClass"]["call"](this, cNum_rightClick);
}
window["DesertChipmunk"] = _0x43c02d;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x43c02d,
  cNum_rightClick,
  a_desertChipmunk,
);
_0x589c0f = _0x26202f;
_0x5e500f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5e500f["prototype"]["constructor"] = _0x5e500f;
_0x5e500f["superClass"] = _0x589c0f;
_0x5e500f["prototype"]["updateZ"] = function () {
  this["z"] = this["flag_eff_grabbedByFlytrap"]
    ? 0x44c + this["rad"]
    : this["flag_usingAbility"]
      ? -0x9d
      : this["rad"];
};
_0x5e500f["prototype"]["animalInfo"] = function () {
  var _0x52deda = {
    aniName: "Meerkat",
    aniCol: "#FF9000",
    skinName: "desert/meerkat/meerkat",
  };
  _0x52deda["upgradeText"] =
    "UPGRADED to " +
    _0x52deda["aniName"] +
    "!\n HOLD to Dig Underground. \nYou can now eat pink cactus fruits!";
  return _0x52deda;
};
_0x5e500f["prototype"]["getSkinName"] = function () {
  return (
    "desert/meerkat/meerkat" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x5e500f["prototype"]["drawAnimalUnderSkinCircle"] = function (_0x405c30) {
  this["flag_usingAbility"] ||
    _0x5e500f["superClass"]["prototype"]["drawAnimalUnderSkinCircle"]["call"](
      this,
      _0x405c30,
    );
};
_0x5e500f["prototype"]["drawUnderSkinTail"] = function (_0x40e411) {
  this["flag_usingAbility"] ||
    _0x5e500f["superClass"]["prototype"]["drawUnderSkinTail"]["call"](
      this,
      _0x40e411,
    );
};
_0x5e500f["prototype"]["basicDrawSkinImg"] = function () {
  if (this["flag_usingAbility"]) {
    this["setSkinScale"]();
    _0x5cf09b["save"]();
    var _0x31e507 = _0x16cb24("skins/desert/meerkat/meerkat1.png");
    if (_0x31e507) {
      var _0x57561b = this["skinScale"],
        _0x15d5ff = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0x31e507,
        -_0x15d5ff * _0x57561b,
        -_0x15d5ff * _0x57561b,
        0x2 * _0x15d5ff * _0x57561b,
        0x2 * _0x15d5ff * _0x57561b,
      );
    }
    _0x5cf09b["restore"]();
  } else _0x5e500f["superClass"]["prototype"]["basicDrawSkinImg"]["call"](this);
};
function _0x5e500f() {
  _0x5e500f["superClass"]["call"](this, cNum_rightClick);
}
window["Meerkat"] = _0x5e500f;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x5e500f,
  cNum_rightClick,
  a_meerkat,
);
_0x589c0f = _0x26202f;
_0x2baa0f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2baa0f["prototype"]["constructor"] = _0x2baa0f;
_0x2baa0f["superClass"] = _0x589c0f;
_0x2baa0f["prototype"]["animalInfo"] = function () {
  var _0x2e1478 = {
    aniName: "Fennec Fox",
    aniCol: "#FF9000",
    skinName: "desert/fennecfox/fennecfox",
  };
  _0x2e1478["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x2e1478["aniName"] +
    "!\x0aFennec\x20Fox\x20has\x20very\x20sharp\x20ears\x20(can\x20see\x20animals\x20in\x20hiding\x20holes).\x0a\x20Press\x20W\x20to\x20Whine!";
  return _0x2e1478;
};
_0x2baa0f["prototype"]["getSkinName"] = function () {
  return (
    "desert/fennecfox/fennecfox" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x2baa0f["prototype"]["flapStart"] = 0x0;
_0x2baa0f["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    0x0 == this["flapStart"] && (this["flapStart"] = _0x2d5a16);
    this["setSkinScale"]();
    var _0x193396 = (_0x2d5a16 - this["flapStart"]) / 0x3e8,
      _0x193396 = _0x525408 ? 0x2 : _0x1e0ff5(_0x193396, 0.5, 0x5, 0x1),
      _0x193396 = Math["round"](_0x193396);
    if (
      (_0x193396 = _0x16cb24(
        "skins/desert/fennecfox/ears" + _0x193396 + ".png",
      ))
    ) {
      var _0x54d226 = this["skinScale"],
        _0x16bdef = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0x193396,
        -_0x16bdef * _0x54d226,
        -_0x16bdef * _0x54d226,
        0x2 * _0x16bdef * _0x54d226,
        0x2 * _0x16bdef * _0x54d226,
      );
    }
  } else this["flapStart"] = 0x0;
};
function _0x2baa0f() {
  _0x2baa0f["superClass"]["call"](this, cNum_rightClick);
}
window["FennecFox"] = _0x2baa0f;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x2baa0f,
  cNum_rightClick,
  a_fennecFox,
);
_0x589c0f = _0x26202f;
_0x1804c3["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1804c3["prototype"]["constructor"] = _0x1804c3;
_0x1804c3["superClass"] = _0x589c0f;
_0x1804c3["prototype"]["animalInfo"] = function () {
  var _0x14a88c = {
    aniName: "Gobi Bear",
    aniCol: "#FF9000",
    skinName: "desert/gobibear/gobibear",
  };
  _0x14a88c["upgradeText"] = "UPGRADED to " + _0x14a88c["aniName"] + "!\x0a";
  return _0x14a88c;
};
_0x1804c3["prototype"]["getSkinName"] = function () {
  return (
    "desert/gobibear/gobibear" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x1804c3["prototype"]["biteStart"] = 0x0;
_0x1804c3["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["biteStart"] && (this["biteStart"] = _0x2d5a16),
      0x190 > _0x2d5a16 - this["biteStart"] &&
        0x0 != this["specType"] &&
        void 0x0 != this["specType"])
    ) {
      var _0x2b32f0 = _0x16cb24("skins/desert/gobibear/gobibear_head1.png"),
        _0x582948 = (_0x2d5a16 - this["biteStart"]) / 0x3e8,
        _0x2ad565 = 1.1 * this["skinScale"];
      _0x2b32f0 &&
        ((frame = 0x0),
        this["flag_flying"] ||
          ((flapAmount = 0x3),
          (flapDur = 0.5),
          (frame = _0x525408
            ? this["birdNoAnimationFlyWingAngle"]
            : _0x1e0ff5(_0x582948, flapDur, flapAmount, 0x2))),
        _0x5cf09b["save"](),
        (_0x582948 = this["rad"]),
        _0x5cf09b["drawImage"](
          _0x2b32f0,
          -_0x582948 * _0x2ad565,
          (-_0x582948 + 0.1 * _0x582948) * _0x2ad565 + frame,
          0x2 * _0x582948 * _0x2ad565,
          0x2 * _0x582948 * _0x2ad565,
        ),
        _0x5cf09b["restore"]());
    }
  } else this["biteStart"] = 0x0;
};
function _0x1804c3() {
  _0x1804c3["superClass"]["call"](this, cNum_rightClick);
}
window["GobiBear"] = _0x1804c3;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1804c3,
  cNum_rightClick,
  a_gobiBear,
);
_0x589c0f = _0x26202f;
_0x2f6322["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2f6322["prototype"]["constructor"] = _0x2f6322;
_0x2f6322["superClass"] = _0x589c0f;
_0x2f6322["prototype"]["animalInfo"] = function () {
  var _0x56604e = {
    aniName: "Camel",
    aniCol: "#FF9000",
    skinName: "desert/camel/camel",
  };
  _0x56604e["upgradeText"] =
    "UPGRADED to " +
    _0x56604e["aniName"] +
    "!\n Press W to Spit. Try eating oranges from trees!";
  return _0x56604e;
};
_0x2f6322["prototype"]["getSkinName"] = function () {
  return (
    "desert/camel/camel" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x2f6322["prototype"]["biteStart"] = 0x0;
_0x2f6322["prototype"]["flapAmount"] = 0x3;
_0x2f6322["prototype"]["flapDur"] = 0x1;
_0x2f6322["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["biteStart"] && (this["biteStart"] = _0x2d5a16),
      0x0 != this["specType"] && void 0x0 != this["specType"])
    ) {
      var _0x5a5991 = _0x16cb24("skins/desert/camel/camel_head1.png"),
        _0x12e333 = (_0x2d5a16 - this["biteStart"]) / 0x3e8,
        _0x30ad8c = 1.1 * this["skinScale"];
      if (_0x5a5991) {
        var _0x52349f = 0x0;
        this["flag_flying"] ||
          (_0x52349f = _0x525408
            ? this["flapAmount"]
            : _0x1e0ff5(_0x12e333, this["flapDur"], this["flapAmount"], 0x2));
        _0x5cf09b["save"]();
        _0x12e333 = this["rad"];
        _0x5cf09b["drawImage"](
          _0x5a5991,
          -_0x12e333 * _0x30ad8c,
          (-_0x12e333 + 0.1 * _0x12e333) * _0x30ad8c - _0x52349f,
          0x2 * _0x12e333 * _0x30ad8c,
          0x2 * _0x12e333 * _0x30ad8c,
        );
        _0x5cf09b["restore"]();
      }
    }
  } else this["biteStart"] = 0x0;
};
function _0x2f6322() {
  _0x2f6322["superClass"]["call"](this, cNum_rightClick);
}
window["Camel"] = _0x2f6322;
_0x30ffd8["setCustomClassForGameObjType"](_0x2f6322, cNum_rightClick, a_camel);
_0x589c0f = _0x297890;
_0x1a6b27["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1a6b27["prototype"]["constructor"] = _0x1a6b27;
_0x1a6b27["superClass"] = _0x589c0f;
_0x1a6b27["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x1a6b27["prototype"]["customDraw"] = function (_0x4573aa) {
  if ((_0x4573aa = _0x16cb24("skins/desert/camel/spit.png"))) {
    _0x5cf09b["save"]();
    var _0x11d779 = this["rad"];
    _0x5cf09b["rotate"](this["angle"]);
    _0x5cf09b["drawImage"](
      _0x4573aa,
      -_0x11d779,
      -_0x11d779,
      0x2 * _0x11d779,
      0x2 * _0x11d779,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x1a6b27() {
  _0x1a6b27["superClass"]["call"](this, o_camelSpit);
}
window["CamelSpit"] = _0x1a6b27;
_0x30ffd8["setCustomClassForGameObjType"](_0x1a6b27, o_camelSpit);
_0x589c0f = _0x26202f;
_0x49ed45["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x49ed45["prototype"]["constructor"] = _0x49ed45;
_0x49ed45["superClass"] = _0x589c0f;
_0x49ed45["prototype"]["animalInfo"] = function () {
  var _0x1414eb = {
    aniName: "Warthog",
    aniCol: "#FF9000",
    skinName: "desert/warthog/warthog",
  };
  _0x1414eb["upgradeText"] =
    "UPGRADED to " + _0x1414eb["aniName"] + "!\nPress W to Dig and Charge.";
  return _0x1414eb;
};
_0x49ed45["prototype"]["getSkinName"] = function () {
  return (
    "desert/warthog/warthog" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x49ed45["prototype"]["flapStart"] = 0x0;
_0x49ed45["prototype"]["drawUnderSkinImgOutline"] = function () {
  _0x49ed45["superClass"]["prototype"]["drawUnderSkinImgOutline"]["call"](this);
  if (this["flag_usingAbility"] && !this["isCharging"]) {
    var _0x4feebe =
      0x1 *
      Math["sin"](
        ((0x2 * Math["PI"]) / 1.5) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
      );
    _0x5cf09b["save"]();
    _0x5cf09b["globalAlpha"] *= 0.8 - 0.2 * _0x4feebe;
    _0x2da197(
      0x0,
      0.3 * this["rad"],
      this["rad"] * (0.9 + 0.12 * _0x4feebe),
      "#b69327",
    );
    _0x2da197(
      0x0,
      0.2 * -this["rad"],
      this["rad"] * (0.9 + 0.09 * _0x4feebe),
      "#b69327",
    );
    _0x5cf09b["restore"]();
  }
};
_0x49ed45["prototype"]["drawUnderSkinImg"] = function () {
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["flapStart"] && (this["flapStart"] = _0x2d5a16),
      this["flag_usingAbility"] && !this["isCharging"])
    ) {
      var _0x483879, _0x366ff9;
      this["setSkinScale"]();
      _0x483879 = (_0x2d5a16 - this["flapStart"]) / 0x3e8;
      _0x483879 = _0x525408 ? 0x0 : _0x1e0ff5(_0x483879, 0.8, 0x1, 0x1);
      _0x483879 = Math["round"](_0x483879);
      0x0 > _0x483879 && (_0x483879 = 0x0);
      var _0x4842f4 = _0x16cb24(
        "skins/desert/warthog/leg" + _0x483879 + ".png",
      );
      _0x4842f4 &&
        ((_0x366ff9 = this["skinScale"]),
        (_0x483879 = this["skinRad"]),
        _0x5cf09b["drawImage"](
          _0x4842f4,
          -_0x483879 * _0x366ff9,
          -_0x483879 * _0x366ff9,
          0x2 * _0x483879 * _0x366ff9,
          0x2 * _0x483879 * _0x366ff9,
        ));
    }
  } else this["flapStart"] = 0x0;
};
_0x49ed45["prototype"]["getAbilityInfo"] = function (_0x40400b) {
  return {
    abilName: "Dig\x20Food\x0aSudden\x20Charge",
    abilImg: "skins/desert/warthog/warthog.png",
  };
};
_0x49ed45["prototype"]["isCharging"] = !0x1;
_0x49ed45["prototype"]["readCustomData_onNewlyVisible"] = function (_0x2f94e6) {
  _0x49ed45["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x2f94e6,
  );
  this["isCharging"] = 0x1 == _0x2f94e6["readUInt8"]();
};
_0x49ed45["prototype"]["readCustomData_onUpdate"] = function (_0x7eeb26) {
  _0x49ed45["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x7eeb26,
  );
  this["isCharging"] = 0x1 == _0x7eeb26["readUInt8"]();
};
function _0x49ed45() {
  _0x49ed45["superClass"]["call"](this, cNum_rightClick);
}
window["Warthog"] = _0x49ed45;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x49ed45,
  cNum_rightClick,
  a_warthog,
);
_0x589c0f = _0x297890;
_0x216f84["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x216f84["prototype"]["constructor"] = _0x216f84;
_0x216f84["superClass"] = _0x589c0f;
_0x216f84["prototype"]["updateZ"] = function () {
  this["z"] = 0x3e8 + this["rad"];
};
_0x216f84["prototype"]["customDraw"] = function (_0x1981e2) {
  _0x5cf09b["save"]();
  var _0x28ccb6 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
  _0x1981e2 = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x28ccb6);
  var _0x3c9ed9 = 0.6,
    _0x28ccb6 = _0x1e0ff5(_0x28ccb6, 0xa, 0x1, 0.5),
    _0x28ccb6 = _0xa9d555(_0x28ccb6, 0x0, 0x1);
  _0x28ccb6 >= _0x3c9ed9 && (_0x3c9ed9 -= _0x28ccb6 - _0x3c9ed9);
  _0x5cf09b["fillStyle"] = "#98803A";
  _0x5cf09b["globalAlpha"] = _0x3c9ed9;
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.5 * -this["rad"],
    0.5 * -this["rad"] + 0xa * this["rPer"],
    Math["max"](0x0, 0.65 * this["rad"] + _0x1981e2),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.5 * this["rad"],
    0.5 * -this["rad"] - 0xa * this["rPer"],
    Math["max"](0x0, 0.73 * this["rad"] - _0x1981e2),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.6 * this["rad"],
    0.4 * this["rad"],
    Math["max"](0x0, 0.78 * this["rad"] + _0x1981e2),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0.5 * -this["rad"],
    0.5 * this["rad"],
    Math["max"](0x0, 0.6 * this["rad"] + this["rPer"] - _0x1981e2),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x5cf09b["restore"]();
};
function _0x216f84() {
  _0x216f84["superClass"]["call"](this, o_dustCloud);
}
window["DustCloud"] = _0x216f84;
_0x30ffd8["setCustomClassForGameObjType"](_0x216f84, o_dustCloud);
_0x589c0f = _0x26202f;
_0x21d53f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x21d53f["prototype"]["constructor"] = _0x21d53f;
_0x21d53f["superClass"] = _0x589c0f;
_0x21d53f["prototype"]["animalInfo"] = function () {
  var _0x404e5d = {
    aniName: "Hyena",
    aniCol: "#FF9000",
    skinName: "desert/hyena/hyena",
  };
  _0x404e5d["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x404e5d["aniName"] +
    "!\nHyenas have a very loud and scary laugh!\nPress W to Laugh.";
  return _0x404e5d;
};
_0x21d53f["prototype"]["getSkinName"] = function () {
  return (
    "desert/hyena/hyena" + (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x21d53f["prototype"]["biteStart"] = 0x0;
_0x21d53f["prototype"]["flapAmount"] = 0x3;
_0x21d53f["prototype"]["flapDur"] = 0x1;
_0x21d53f["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["biteStart"] && (this["biteStart"] = _0x2d5a16),
      0x0 != this["specType"] && void 0x0 != this["specType"])
    ) {
      var _0x48000d = _0x16cb24("skins/desert/hyena/hyena_head.png"),
        _0x491007 = (_0x2d5a16 - this["biteStart"]) / 0x3e8,
        _0x151769 = 1.1 * this["skinScale"];
      _0x48000d &&
        ((frame = 0x0),
        this["flag_flying"] ||
          (frame = _0x525408
            ? this["flapAmount"]
            : _0x1e0ff5(_0x491007, this["flapDur"], this["flapAmount"], 0x2)),
        _0x5cf09b["save"](),
        (_0x491007 = this["rad"]),
        _0x5cf09b["drawImage"](
          _0x48000d,
          -_0x491007 * _0x151769,
          (-_0x491007 + 0.1 * _0x491007) * _0x151769 + frame,
          0x2 * _0x491007 * _0x151769,
          0x2 * _0x491007 * _0x151769,
        ),
        _0x5cf09b["restore"]());
    }
  } else this["biteStart"] = 0x0;
};
_0x21d53f["prototype"]["getAbilityInfo"] = function (_0x338f40) {
  return {
    abilName: "Laughs!",
    abilImg: "skins/desert/hyena/hyena2.png",
  };
};
function _0x21d53f() {
  _0x21d53f["superClass"]["call"](this, cNum_rightClick);
}
window["Hyena"] = _0x21d53f;
_0x30ffd8["setCustomClassForGameObjType"](_0x21d53f, cNum_rightClick, a_hyena);
_0x4c36e0 = _0x438993;
_0x589c0f = _0x9928bf;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x438993["prototype"]["updateZ"] = function () {
  this["z"] = 0x186a2;
};
_0x438993["prototype"]["customDraw"] = function (_0x10ce87) {
  _0x5cf09b["save"]();
  if ((_0x10ce87 = _0x16cb24("skins/desert/hyena/laugh.png"))) {
    var _0x595c0c = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    rShift = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x595c0c);
    _0x595c0c = _0x1e0ff5(_0x595c0c, 5.1, 0x1, 0x1);
    _0x595c0c = _0xa9d555(_0x595c0c, 0x0, 0x1);
    _0x5cf09b["globalAlpha"] = _0x595c0c;
    _0x595c0c = this["rad"];
    _0x5cf09b["rotate"](this["angle"] + _0x52a3b5(-0x5a));
    _0x5cf09b["drawImage"](
      _0x10ce87,
      0x1 * -_0x595c0c,
      0x1 * -_0x595c0c,
      0x2 * _0x595c0c,
      0x2 * _0x595c0c,
    );
  }
  _0x5cf09b["restore"]();
  this["drawChat"]();
};
_0x438993["prototype"]["drawChat"] = function () {
  if (null != this["aLine"]) {
    _0x5cf09b["save"]();
    _0x5cf09b["font"] = "10px Arial";
    _0x5cf09b["lineWidth"] = 0x1;
    _0x5cf09b["textAlign"] = "center";
    _0x5cf09b["textBaseline"] = "middle";
    var _0x337541 = this["aLine"];
    _0x337541["chatA"] +=
      0.1 *
      ((_0x2d5a16 > _0x337541["chatFadeT"] ? 0x0 : 0x1) - _0x337541["chatA"]);
    _0x5cf09b["shadowOffsetX"] = 0x0;
    _0x5cf09b["shadowOffsetY"] = 0x0;
    0.02 > _0x337541["chatA"] && (this["aLine"] = null);
    var _0x2a559b = _0x5cf09b["measureText"](_0x337541["chatTxt"])["width"];
    _0x5cf09b["globalAlpha"] = 0.8 * _0x337541["chatA"];
    _0x5cf09b["fillStyle"] = _0xf59bda(this["curBiome"]);
    _0x5cf09b["fillRect"](
      this["x"] - 0x1 - _0x2a559b / 0x2,
      this["y"] - this["rad"] - 0x5 - 0x1,
      _0x2a559b + 0x2,
      0xc,
    );
    _0x5cf09b["fillStyle"] = "#F1C34C";
    _0x525408 ||
      ((_0x5cf09b["shadowOffsetX"] = 0x1),
      (_0x5cf09b["shadowOffsetY"] = 0x1),
      (_0x5cf09b["shadowColor"] = "black"));
    _0x5cf09b["globalAlpha"] = _0x337541["chatA"];
    _0x5cf09b["fillText"](
      _0x337541["chatTxt"],
      this["x"],
      this["y"] - this["rad"],
    );
    _0x5cf09b["restore"]();
  }
};
function _0x438993() {
  _0x438993["superClass"]["call"](this);
}
_0x438993["prototype"]["aLine"] = null;
_0x438993["prototype"]["readCustomData_onNewlyVisible"] = function (_0x365eb0) {
  _0x438993["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x365eb0,
  );
  this["aLine"] = {
    chatTxt: "Hehehe",
    chatFadeT: _0x2d5a16 + 0xfa0,
    chatA: 0x0,
  };
};
window["HyenaLaugh"] = _0x438993;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x438993,
  o_abilityGObj,
  ability_hyena,
);
_0x589c0f = _0x26202f;
_0x3835f2["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3835f2["prototype"]["constructor"] = _0x3835f2;
_0x3835f2["superClass"] = _0x589c0f;
_0x3835f2["prototype"]["animalInfo"] = function () {
  var _0x3457e4 = {
    aniName: "Rattle Snake",
    aniCol: "#FF9000",
    skinName: "desert/rattlesnake/rattlesnake",
  };
  _0x3457e4["upgradeText"] =
    "UPGRADED to " +
    _0x3457e4["aniName"] +
    "!\nThe Rattle Snake is a very dangerous animal. \nHOLD W to Rattle.";
  return _0x3457e4;
};
_0x3835f2["prototype"]["getSkinName"] = function () {
  return (
    "desert/rattlesnake/rattlesnake" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x3835f2["prototype"]["biteStart"] = 0x0;
_0x3835f2["prototype"]["drawUnderSkinImg"] = function () {
  if (!this["flag_usingAbility"]) {
    var _0x22cd69 = this["rad"] - this["outlineW"],
      _0x516ccb = 0x1f4 / 0x154,
      _0x3f7f1c = _0x16cb24("skins/desert/rattlesnake/tongue.png"),
      _0x2bfbd9 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x2bfbd9 = _0x525408 ? 0x0 : _0x1e0ff5(_0x2bfbd9, 0.7, 0x6, 0.5),
      _0x248b94 = _0x525408 ? 0x0 : 0x5;
    _0x3f7f1c &&
      _0x5cf09b["drawImage"](
        _0x3f7f1c,
        -_0x22cd69 * _0x516ccb,
        -(_0x22cd69 + _0x248b94 + _0x2bfbd9) * _0x516ccb,
        0x2 * _0x22cd69 * _0x516ccb,
        0x2 * _0x22cd69 * _0x516ccb,
      );
  }
};
_0x3835f2["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    0x0 == this["biteStart"] && (this["biteStart"] = _0x2d5a16);
    if (0x0 != this["specType"] && void 0x0 != this["specType"]) {
      var _0x9250d2 = _0x16cb24(
          "skins/desert/rattlesnake/rattlesnake_head.png",
        ),
        _0x2a54c0 = 0x1 * this["skinScale"],
        _0x25f7ae;
      _0x9250d2 &&
        (_0x5cf09b["save"](),
        (_0x25f7ae = this["rad"]),
        _0x5cf09b["drawImage"](
          _0x9250d2,
          -_0x25f7ae * _0x2a54c0,
          1.2 * -_0x25f7ae * _0x2a54c0,
          0x2 * _0x25f7ae * _0x2a54c0,
          0x2 * _0x25f7ae * _0x2a54c0,
        ),
        _0x5cf09b["restore"]());
    }
    _0x25f7ae = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    _0x2a54c0 = _0x525408 ? 0x0 : _0x1e0ff5(_0x25f7ae, 0.1, 0.2, 0x2);
    _0x25f7ae = 1.3 * this["rad"];
    if ((_0x9250d2 = _0x16cb24("skins/desert/rattlesnake/rattle.png"))) {
      _0x5cf09b["save"]();
      var _0xffe14d = -(-0x0 + _0x2a54c0) * _0x52a3b5(0x5),
        _0x2a54c0 = 1.2 * this["skinScale"];
      _0x5cf09b["rotate"](_0x52a3b5(-0x0) + _0xffe14d);
      _0x5cf09b["drawImage"](
        _0x9250d2,
        -_0x25f7ae * _0x2a54c0,
        0.7 * -_0x25f7ae * _0x2a54c0,
        0x2 * _0x25f7ae * _0x2a54c0,
        0x2 * _0x25f7ae * _0x2a54c0,
      );
      _0x5cf09b["restore"]();
    }
  } else this["biteStart"] = 0x0;
};
_0x3835f2["prototype"]["getAbilityInfo"] = function (_0x516a0c) {
  return {
    abilName: "Rattle!",
    abilImg: "skins/desert/rattlesnake/rattlesnake.png",
  };
};
function _0x3835f2() {
  _0x3835f2["superClass"]["call"](this, cNum_rightClick);
}
window["RattleSnake"] = _0x3835f2;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x3835f2,
  cNum_rightClick,
  a_rattleSnake,
);
_0x4c36e0 = _0x5db13c;
_0x589c0f = _0x9928bf;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x5db13c["prototype"]["updateZ"] = function () {
  this["z"] = 0x186a2;
};
_0x5db13c["prototype"]["customDraw"] = function (_0x564d04) {
  _0x5cf09b["save"]();
  if ((_0x564d04 = _0x16cb24("skins/desert/rattlesnake/circle.png"))) {
    var _0x3cbb38 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    rShift = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x3cbb38);
    _0x3cbb38 = _0x1e0ff5(_0x3cbb38, 5.1, 0x1, 0x1);
    _0x3cbb38 = _0xa9d555(_0x3cbb38, 0x0, 0x1);
    _0x5cf09b["globalAlpha"] = _0x3cbb38;
    _0x3cbb38 = 0.8 * this["rad"];
    _0x5cf09b["drawImage"](
      _0x564d04,
      0x1 * -_0x3cbb38,
      0x1 * -_0x3cbb38,
      0x2 * _0x3cbb38,
      0x2 * _0x3cbb38,
    );
  }
  _0x5cf09b["restore"]();
};
function _0x5db13c() {
  _0x5db13c["superClass"]["call"](this);
}
window["SnakeRattle"] = _0x5db13c;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x5db13c,
  o_abilityGObj,
  ability_rattleSnake,
);
_0x589c0f = _0x26202f;
_0x1a60bf["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1a60bf["prototype"]["constructor"] = _0x1a60bf;
_0x1a60bf["superClass"] = _0x589c0f;
_0x1a60bf["prototype"]["getSkinFolder"] = function (_0x4fce06) {
  return "/desert/vulture/" + (0x1 == this["animalSpecies"] ? "1/" : "");
};
_0x1a60bf["prototype"]["getAbilityInfo"] = function (_0x21eec4) {
  _0x21eec4 = {
    abilName: "Fly/ Pickup Bones",
  };
  _0x21eec4["abilImg"] = this["getSkinFolder"]() + "vulture.png";
  return _0x21eec4;
};
_0x1a60bf["prototype"]["animalInfo"] = function () {
  var _0x27f099 = {
    aniName: "Vulture",
    aniCol: "#FF9000",
  };
  _0x27f099["skinName"] = this["getSkinFolder"]() + "vulture";
  _0x27f099["upgradeText"] =
    "UPGRADED to " +
    (0x1 == this["animalSpecies"] ? "Rare " : "") +
    _0x27f099["aniName"] +
    "!\nPress W to Grab/Drop bones" +
    (0x1 == this["animalSpecies"] ? "\x20and\x20animals" : "") +
    " on other animals,\n (Hint: Use ability on hills to fly) \nTry Eating bones too!";
  return _0x27f099;
};
_0x1a60bf["prototype"]["getSkinName"] = function () {
  var _0x591830 = this["getSkinFolder"]() + "vulture";
  return (_0x591830 =
    this["flag_flying"] && this["flag_usingAbility"]
      ? _0x591830 + 0x2
      : _0x591830 + (0x0 == this["specType"] ? "" : this["specType"]));
};
_0x1a60bf["prototype"]["getHead"] = function (_0x58d68e, _0x1b67db) {
  return "skins/" + this["getSkinFolder"]() + _0x58d68e + "_head1.png";
};
_0x1a60bf["prototype"]["getWing"] = function (_0x224bbe, _0x99bd56, _0xe84e9d) {
  return (
    "skins/" +
    this["getSkinFolder"]() +
    _0x224bbe +
    "_wing" +
    _0x99bd56 +
    ".png"
  );
};
_0x1a60bf["prototype"]["flaps"] = 0x0;
_0x1a60bf["prototype"]["flapsMod"] = 0x3;
_0x1a60bf["prototype"]["countFlap"] = !0x0;
_0x1a60bf["prototype"]["canFlap"] = !_0x525408;
_0x1a60bf["prototype"]["resumeFlapT"] = 0x0;
_0x1a60bf["prototype"]["lastFlapFrame"] = 0x0;
_0x1a60bf["prototype"]["sF"] = -0x1;
_0x1a60bf["prototype"]["wF"] = 0x1;
_0x1a60bf["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    !this["canFlap"] &&
      this["flag_flying"] &&
      _0x2d5a16 > this["resumeFlapT"] &&
      (this["canFlap"] = !0x0);
    var _0x22d002 = 0x1f4 / 0x154;
    _0x5cf09b["save"]();
    var _0x4718ed = this["flag_flying"] ? 0x2d : 0x2f,
      _0x2bb0ba = this["flag_flying"] ? 0x5a : 0x2d,
      _0x14d85c = this["flag_flying"] ? 0.2 : 0.001,
      _0x5cc8d3 = this["flag_flying"] ? 2.5 : 2.3,
      _0x10a445 = this["flag_flying"] ? 2.2 : 2.7,
      _0x2ea966 = this["flag_flying"] ? 1.2 : 0x1,
      _0x423031 = this["flag_flying"] ? 0.35 : 0.2,
      _0x40bd2c = this["flag_flying"] ? "" : "2",
      _0xb26b7d = (_0x2d5a16 - this["resumeFlapT"]) / 0x3e8,
      _0x423031 = this["canFlap"]
        ? _0x1e0ff5(_0xb26b7d, _0x2ea966, _0x423031, 0x2)
        : this["birdNoAnimationFlyWingAngle"];
    this["flag_flying"] && 0x0 > _0x423031 && this["countFlap"]
      ? ((this["countFlap"] = !0x1),
        this["flaps"]++,
        0x0 == this["flaps"] % this["flapsMod"] &&
          ((this["lastFlapFrame"] = _0x423031),
          (this["canFlap"] = !0x1),
          (this["resumeFlapT"] = +new Date() + 0x5dc)))
      : 0x0 < _0x423031 && !this["countFlap"] && (this["countFlap"] = !0x0);
    this["canFlap"] || (_0x423031 = this["lastFlapFrame"]);
    _0x5cc8d3 += this["sF"] * _0x423031;
    _0x10a445 += this["wF"] * _0x423031;
    if (
      (_0xb26b7d = _0x16cb24(this["getWing"]("vulture", _0x40bd2c + 0x1, !0x1)))
    ) {
      _0x5cf09b["save"]();
      var _0x1ec550 = -(-_0x14d85c + _0x423031) * _0x52a3b5(_0x2bb0ba),
        _0x2ea966 = 0.8 * this["rad"];
      _0x5cf09b["rotate"](_0x52a3b5(_0x4718ed) + _0x1ec550);
      var _0x1ec550 = this["rad"],
        _0x567296 = _0x2ea966 * _0x10a445 * 0.62,
        _0x2ea966 = _0x2ea966 * _0x5cc8d3;
      _0x5cf09b["drawImage"](
        _0xb26b7d,
        0x0 + -0.2 * _0x567296,
        _0x1ec550 + -1.7 * _0x2ea966,
        _0x567296,
        _0x2ea966,
      );
      _0x5cf09b["restore"]();
    }
    if (
      (_0xb26b7d = _0x16cb24(this["getWing"]("vulture", _0x40bd2c + 0x2, !0x1)))
    )
      (_0x5cf09b["save"](),
        (_0x1ec550 = -(-_0x14d85c + _0x423031) * _0x52a3b5(-_0x2bb0ba)),
        (_0x2ea966 = 0.8 * this["rad"]),
        _0x5cf09b["rotate"](_0x52a3b5(-_0x4718ed) + _0x1ec550),
        (_0x1ec550 = this["rad"]),
        (_0x567296 = _0x2ea966 * _0x10a445 * 0.62),
        (_0x2ea966 *= _0x5cc8d3),
        _0x5cf09b["drawImage"](
          _0xb26b7d,
          0x0 + -0.8 * _0x567296,
          _0x1ec550 + -1.7 * _0x2ea966,
          _0x567296,
          _0x2ea966,
        ),
        _0x5cf09b["restore"]());
    _0x5cf09b["restore"]();
    0x0 != this["specType"] &&
      void 0x0 != this["specType"] &&
      (_0x4718ed = _0x16cb24(this["getHead"]("vulture", !0x1))) &&
      ((_0x2ea966 = this["rad"]),
      (_0x2bb0ba = this["flag_flying"]
        ? (-_0x2ea966 + 0.4 * _0x2ea966) * _0x22d002
        : (-_0x2ea966 + 0.1 * _0x2ea966) * _0x22d002),
      _0x5cf09b["save"](),
      _0x5cf09b["drawImage"](
        _0x4718ed,
        -_0x2ea966 * _0x22d002,
        _0x2bb0ba,
        0x2 * _0x2ea966 * _0x22d002,
        0x2 * _0x2ea966 * _0x22d002,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x1a60bf() {
  _0x1a60bf["superClass"]["call"](this, cNum_rightClick);
  0x0 == this["resumeFlapT"] && (this["resumeFlapT"] = +new Date());
}
window["Vulture"] = _0x1a60bf;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x1a60bf,
  cNum_rightClick,
  a_vulture,
);
_0x589c0f = _0x297890;
_0x5ed079["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5ed079["prototype"]["constructor"] = _0x5ed079;
_0x5ed079["superClass"] = _0x589c0f;
_0x5ed079["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x5ed079["prototype"]["customDraw"] = function (_0x5783e4) {
  if ((_0x5783e4 = _0x16cb24("img/carcass/bone.png"))) {
    _0x5cf09b["save"]();
    var _0x102e1d = 0x1 * this["rad"];
    _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
    _0x5cf09b["drawImage"](
      _0x5783e4,
      -_0x102e1d,
      -_0x102e1d,
      0x2 * _0x102e1d,
      0x2 * _0x102e1d,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x5ed079() {
  _0x5ed079["superClass"]["call"](this, o_bone);
}
window["Bone"] = _0x5ed079;
_0x30ffd8["setCustomClassForGameObjType"](_0x5ed079, o_bone);
_0x589c0f = _0x26202f;
_0x17f90c["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x17f90c["prototype"]["constructor"] = _0x17f90c;
_0x17f90c["superClass"] = _0x589c0f;
_0x17f90c["prototype"]["animalInfo"] = function () {
  var _0x4da251 = {
    aniName: "Bison",
    aniCol: "#FF9000",
    skinName: "desert/bison/bison",
  };
  _0x4da251["upgradeText"] =
    "UPGRADED to " +
    _0x4da251["aniName"] +
    "!\nHold W to charge and toss opponent in air.";
  return _0x4da251;
};
_0x17f90c["prototype"]["getAbilityInfo"] = function (_0x3bda69) {
  return {
    abilName: "Gores!",
    abilImg: "skins/desert/bison/bison_ability.png",
  };
};
_0x17f90c["prototype"]["getSkinName"] = function () {
  return "desert/bison/bison" + (0x0 == this["specType"] ? "" : 0x1);
};
_0x17f90c["prototype"]["drawUnderSkinImgOutline"] = function () {
  _0x17f90c["superClass"]["prototype"]["drawUnderSkinImgOutline"]["call"](this);
  this["flag_usingAbility"] && this["isHitingAnimal"] && this["showBackLeg"]();
};
_0x17f90c["prototype"]["isHitingAnimal"] = !0x1;
_0x17f90c["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    if (0x0 != this["specType"] && void 0x0 != this["specType"]) {
      this["isHitingAnimal"] ||
        0x2 != this["specType"] ||
        (this["isHitingAnimal"] = !0x0);
      var _0xf2da44 = _0x16cb24("skins/desert/bison/body_front.png"),
        _0x6a3907 = 0x1 * this["skinScale"],
        _0xad8ad2;
      _0xf2da44 &&
        ((frame = 0x0),
        _0x5cf09b["save"](),
        (_0xad8ad2 = this["rad"]),
        _0x5cf09b["drawImage"](
          _0xf2da44,
          -_0xad8ad2 * _0x6a3907,
          -_0xad8ad2 * _0x6a3907,
          0x2 * _0xad8ad2 * _0x6a3907,
          0x2 * _0xad8ad2 * _0x6a3907,
        ),
        _0x5cf09b["restore"]());
      _0xf2da44 = _0x16cb24(
        "skins/desert/bison/bison_head" + this["specType"] + ".png",
      );
      _0x6a3907 = 1.01 * this["skinScale"];
      _0xf2da44 &&
        ((frame = 0x0),
        _0x5cf09b["save"](),
        (_0xad8ad2 = this["rad"]),
        _0x5cf09b["drawImage"](
          _0xf2da44,
          -_0xad8ad2 * _0x6a3907,
          (-_0xad8ad2 + 0.2 * _0xad8ad2) * _0x6a3907 + frame,
          0x2 * _0xad8ad2 * _0x6a3907,
          0x2 * _0xad8ad2 * _0x6a3907,
        ),
        _0x5cf09b["restore"]());
    }
  } else
    ((this["legHeightF"] = this["legYAnchorF"] = 0x0),
      (this["isHitingAnimal"] = !0x1));
};
_0x17f90c["prototype"]["legYAnchorF"] = 2.3;
_0x17f90c["prototype"]["legStretchW"] = 1.3;
_0x17f90c["prototype"]["legStretchH"] = 0x1;
_0x17f90c["prototype"]["legHeightF"] = 0x14;
_0x17f90c["prototype"]["showBackLeg"] = function () {
  var _0x4dc6bc = _0x1e0ff5(
      (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      0.3,
      0x1,
      0.5,
    ),
    _0x3c68c = "front";
  0.5 >= _0x4dc6bc && 0.1 < _0x4dc6bc
    ? ((_0x3c68c = "front"),
      (this["legYAnchorF"] = 0x1),
      (this["legHeightF"] = 0x14))
    : 0.5 < _0x4dc6bc &&
      ((_0x3c68c = "back"),
      (this["legYAnchorF"] = 2.3),
      (this["legHeightF"] = -0x5));
  _0x5cf09b["save"]();
  var _0x39bbd9 = _0x5cf09b["globalAlpha"];
  _0x5cf09b["globalAlpha"] = 0.1 * _0x39bbd9;
  _0x2da197(0x0, 0x0, this["rad"], "#755A2A");
  _0x5cf09b["globalAlpha"] = 0x1 * _0x39bbd9;
  if ((_0x3c68c = _0x16cb24("skins/desert/bison/" + _0x3c68c + "_legs.png"))) {
    var _0x46b275 = 0.6 * this["rad"],
      _0x39bbd9 = 0x2 * _0x46b275 * this["legStretchW"],
      _0x4dc6bc = 0x2 * _0x46b275 * _0x4dc6bc;
    _0x5cf09b["drawImage"](
      _0x3c68c,
      0x0 + -0.5 * _0x39bbd9,
      this["rad"] +
        -0.95 * (_0x4dc6bc + this["legHeightF"]) * this["legYAnchorF"],
      _0x39bbd9,
      _0x4dc6bc * this["legStretchH"],
    );
  }
  _0x5cf09b["restore"]();
};
function _0x17f90c() {
  _0x17f90c["superClass"]["call"](this, cNum_rightClick);
}
window["Bison"] = _0x17f90c;
_0x30ffd8["setCustomClassForGameObjType"](_0x17f90c, cNum_rightClick, a_bison);
_0x589c0f = _0x26202f;
_0x42935b["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x42935b["prototype"]["constructor"] = _0x42935b;
_0x42935b["superClass"] = _0x589c0f;
_0x42935b["prototype"]["animalInfo"] = function () {
  var _0x192015 = {
    aniName: "Komodo Dragon",
    aniCol: "#FF9000",
    skinName: "desert/komododragon/komododragon",
  };
  _0x192015["upgradeText"] =
    "UPGRADED to " +
    _0x192015["aniName"] +
    "!\x0a" +
    _0x192015["aniName"] +
    " have very poisonous bite. Press W to bite! Also eat bones.";
  return _0x192015;
};
_0x42935b["prototype"]["getAbilityInfo"] = function (_0x92c81f) {
  return {
    abilName: "Poison Bite\n(Sweat Prey)",
    abilImg: "skins/desert/komododragon/komododragon_ability.png",
  };
};
_0x42935b["prototype"]["getSkinName"] = function () {
  return (
    "desert/komododragon/komododragon" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x42935b["prototype"]["updateZ"] = function () {
  this["z"] = this["flag_eff_grabbedByFlytrap"]
    ? 0x44c + this["rad"]
    : this["flag_usingAbility"] && !this["flag_underWater"]
      ? 0xa * this["rad"]
      : this["flag_flying"] && this["flag_isGrabbed"]
        ? 0x1863c
        : this["rad"];
};
_0x42935b["prototype"]["straightTongueOffsetY"] = -0.45;
_0x42935b["prototype"]["straightTongueScaleF"] = 1.8;
_0x42935b["prototype"]["drawUnderSkinImg"] = function () {
  if (
    0x0 == this["specType"] &&
    (this["setSkinScale"](),
    !(
      +new Date() < this["spawnTime"] + 0x1388 ||
      this["flag_usingAbility"] ||
      this["wasLicking"]
    ) && +new Date() > this["nextShowT"])
  ) {
    var _0x51ee58 = this["skinScale"] * this["straightTongueScaleF"],
      _0x570144 = this["skinRad"],
      _0x5e119b = _0x16cb24("skins/desert/komododragon/tongue.png"),
      _0x2d5025 = _0x1e0ff5(
        (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
        1.2,
        0x8,
        0.5,
      );
    _0x5e119b &&
      _0x5cf09b["drawImage"](
        _0x5e119b,
        -_0x570144 * _0x51ee58,
        (-_0x570144 + _0x570144 * this["straightTongueOffsetY"]) * _0x51ee58 +
          _0x2d5025,
        0x2 * _0x570144 * _0x51ee58,
        0x2 * _0x570144 * _0x51ee58,
      );
  }
};
_0x42935b["prototype"]["tongueAnimationDur"] = 0x1;
_0x42935b["prototype"]["tongueScaleF"] = 1.5;
_0x42935b["prototype"]["tongueAncherY"] = -0.21;
_0x42935b["prototype"]["showTongue"] = !0x0;
_0x42935b["prototype"]["nextShowT"] = 0x0;
_0x42935b["prototype"]["lastLickSide"] = 0x0;
_0x42935b["prototype"]["wasLicking"] = !0x1;
_0x42935b["prototype"]["isLicking"] = !0x1;
_0x42935b["prototype"]["lickFaceOffsetY"] = -0.3;
_0x42935b["prototype"]["biteStart"] = 0x0;
var rf = -0.15,
  tailF = -0.2,
  tailS = 0x1;
_0x42935b["prototype"]["drawSkinCustomization"] = function () {
  this["setSkinScale"]();
  if (!this["flag_underWater"]) {
    var _0xa59077 = _0x16cb24(
      "skins/desert/komododragon/komododragon_tail.png",
    );
    if (_0xa59077) {
      var _0x237c49 = this["skinScale"] * tailS,
        _0x55a09c = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0xa59077,
        -_0x55a09c * _0x237c49,
        (-_0x55a09c + _0x55a09c * tailF) * _0x237c49,
        0x2 * _0x55a09c * _0x237c49,
        0x2 * _0x55a09c * _0x237c49,
      );
    }
  }
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["biteStart"] && (this["biteStart"] = _0x2d5a16),
      0x0 != this["specType"] && void 0x0 != this["specType"])
    ) {
      if (
        (_0xa59077 = _0x16cb24(
          "skins/desert/komododragon/komododragon_neck.png",
        ))
      ) {
        var _0x8422f7 = (_0x2d5a16 - this["biteStart"]) / 0x3e8,
          _0x3225ad = _0x1e0ff5(_0x8422f7, 0x1, 0x5, 0x1);
        _0x5cf09b["save"]();
        _0x55a09c = this["rad"];
        _0x237c49 = 0x1 * this["skinScale"];
        _0x5cf09b["drawImage"](
          _0xa59077,
          -_0x55a09c * _0x237c49,
          (-_0x55a09c + -0.05 * _0x55a09c) * _0x237c49 + _0x3225ad,
          0x2 * _0x55a09c * _0x237c49,
          0x2 * _0x55a09c * _0x237c49,
        );
        _0x5cf09b["restore"]();
      }
      _0xa59077 = _0x16cb24(
        "skins/desert/komododragon/komododragon_attack.png",
      );
      _0x237c49 = 0x1 * this["skinScale"];
      _0x55a09c = this["skinRad"];
      _0x3225ad = _0x1e0ff5(_0x8422f7, 0.9, 0xc, 0x1);
      _0xa59077 &&
        (_0x5cf09b["save"](),
        _0x5cf09b["drawImage"](
          _0xa59077,
          -_0x55a09c * _0x237c49,
          -_0x55a09c * _0x237c49 + _0x3225ad,
          0x2 * _0x55a09c * _0x237c49,
          0x2 * _0x55a09c * _0x237c49,
        ),
        _0x5cf09b["restore"]());
      _0x5cf09b["save"]();
      if ((_0xa59077 = _0x16cb24("skins/desert/komododragon/licked_face.png")))
        ((_0x8422f7 = this["lickedAmt"] / 0x64),
          (_0x5cf09b["globalAlpha"] = _0x8422f7),
          _0x5cf09b["drawImage"](
            _0xa59077,
            -_0x55a09c * _0x237c49,
            (-_0x55a09c + _0x55a09c * rf) * _0x237c49 + _0x3225ad,
            0x2 * _0x55a09c * _0x237c49,
            0x2 * _0x55a09c * _0x237c49,
          ));
      _0x5cf09b["restore"]();
    }
  } else {
    this["biteStart"] = 0x0;
    if (!this["flag_underWater"]) {
      _0x5cf09b["save"]();
      if ((_0xa59077 = _0x16cb24("skins/desert/komododragon/licked_face.png")))
        ((_0x8422f7 = this["lickedAmt"] / 0x64),
          (_0x5cf09b["globalAlpha"] = _0x8422f7),
          (_0x237c49 = this["skinScale"]),
          (_0x55a09c = this["skinRad"]),
          _0x5cf09b["drawImage"](
            _0xa59077,
            -_0x55a09c * _0x237c49,
            -_0x55a09c * _0x237c49,
            0x2 * _0x55a09c * _0x237c49,
            0x2 * _0x55a09c * _0x237c49,
          ));
      _0x5cf09b["restore"]();
    }
    0x0 == this["specType"] &&
      (!this["wasLicking"] && this["isLicking"] && (this["wasLicking"] = !0x0),
      this["wasLicking"] &&
        (+new Date() > this["nextShowT"] &&
          !this["showTongue"] &&
          (this["showTongue"] = !0x0),
        this["showTongue"] &&
          ((_0x8422f7 = (_0x2d5a16 - this["nextShowT"]) / 0x3e8),
          (_0x3225ad = _0x1e0ff5(
            _0x8422f7,
            this["tongueAnimationDur"],
            0xd,
            0.5,
          )),
          (_0x3225ad = Math["round"](_0x3225ad)),
          !(0x0 > _0x3225ad) &&
            (0xd == _0x3225ad &&
              ((this["nextShowT"] =
                +new Date() + 0xbb8 + 0x1388 * Math["random"]()),
              (this["showTongue"] = !0x1),
              (this["lastLickSide"] = this["lickSide"]),
              (this["wasLicking"] = !0x1)),
            this["showTongue"] &&
              (_0xa59077 = _0x16cb24(
                "skins/desert/komododragon/tongue" + _0x3225ad + ".png",
              )))))) &&
      ((_0x237c49 = this["skinScale"] * this["tongueScaleF"]),
      (_0x55a09c = this["skinRad"]),
      _0x5cf09b["save"](),
      0x1 == this["lastLickSide"] && _0x5cf09b["scale"](-0x1, 0x1),
      _0x5cf09b["drawImage"](
        _0xa59077,
        -_0x55a09c * _0x237c49,
        (-_0x55a09c + _0x55a09c * this["tongueAncherY"]) * _0x237c49,
        0x2 * _0x55a09c * _0x237c49,
        0x2 * _0x55a09c * _0x237c49,
      ),
      _0x5cf09b["restore"]());
  }
};
_0x42935b["prototype"]["lickSide"] = 0x0;
_0x42935b["prototype"]["lickedAmt"] = 0x0;
_0x42935b["prototype"]["readCustomData_onNewlyVisible"] = function (_0x31dddc) {
  _0x42935b["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x31dddc,
  );
  this["readInfo"](_0x31dddc);
};
_0x42935b["prototype"]["readCustomData_onUpdate"] = function (_0xe92c25) {
  _0x42935b["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0xe92c25,
  );
  this["readInfo"](_0xe92c25);
};
_0x42935b["prototype"]["readInfo"] = function (_0x287048) {
  var _0xfe7d0e = 0x1 == _0x287048["readUInt8"]();
  !this["isLicking"] && _0xfe7d0e
    ? (this["nextShowT"] = +new Date() + 0xbb8)
    : this["isLicking"] &&
      !_0xfe7d0e &&
      (this["nextShowT"] = +new Date() + 0xbb8);
  this["isLicking"] = _0xfe7d0e;
  this["lickSide"] = _0x287048["readUInt8"]();
  this["lickedAmt"] = _0x287048["readUInt8"]();
};
function _0x42935b() {
  _0x42935b["superClass"]["call"](this, cNum_rightClick);
}
window["KomodoDragon"] = _0x42935b;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x42935b,
  cNum_rightClick,
  a_komodoDragon,
);
_0x589c0f = _0x297890;
_0x359fbe["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x359fbe["prototype"]["constructor"] = _0x359fbe;
_0x359fbe["superClass"] = _0x589c0f;
_0x359fbe["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x359fbe["prototype"]["customDraw"] = function (_0x388258) {
  _0x5cf09b["save"]();
  this["drawOutlinedCircle"]("", col_sweat);
  _0x5cf09b["restore"]();
};
function _0x359fbe() {
  _0x359fbe["superClass"]["call"](this, o_sweatPoison);
}
window["SweatPoison"] = _0x359fbe;
_0x30ffd8["setCustomClassForGameObjType"](_0x359fbe, o_sweatPoison);
_0x589c0f = _0x297890;
_0x2b7769["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2b7769["prototype"]["constructor"] = _0x2b7769;
_0x2b7769["superClass"] = _0x589c0f;
_0x2b7769["prototype"]["updateZ"] = function () {
  this["z"] = -0x9a;
};
_0x2b7769["prototype"]["customDraw"] = function (_0x4a5b91) {
  _0x5cf09b["save"]();
  this["rPer"] = 0x0;
  this["drawOutlinedCircle"]("", col_sweat);
  _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
  _0x4a5b91 =
    0x4 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 0x7) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](
    0x0,
    0x0,
    Math["max"](0x0, this["rad"] - 0x1 + _0x4a5b91),
    0x0,
    0x2 * Math["PI"],
  );
  _0x5cf09b["fill"]();
  _0x525408 ||
    (_0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - 0x1 + _0x4a5b91),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.45 * this["rad"],
      0.45 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x4a5b91),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.5 * this["rad"],
      0.5 * this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.4 * this["rad"] + _0x4a5b91),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.55 * -this["rad"] * 0.707,
      0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x4a5b91),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.75 * -this["rad"],
      0.35 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.3 * this["rad"] + _0x4a5b91),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    0x32 < this["rad"] &&
      (_0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] + 0xa * this["rPer"],
        0x32 * this["rPer"],
        0x8,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] - 0x14 * this["rPer"],
        0x32 * this["rPer"],
        0xa,
        0xa,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"]()));
  _0x5cf09b["restore"]();
};
function _0x2b7769() {
  _0x2b7769["superClass"]["call"](this, o_poisonPool);
}
window["PoisonPool"] = _0x2b7769;
_0x30ffd8["setCustomClassForGameObjType"](_0x2b7769, o_poisonPool);
_0x589c0f = _0x26202f;
_0x334efe["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x334efe["prototype"]["constructor"] = _0x334efe;
_0x334efe["superClass"] = _0x589c0f;
_0x334efe["prototype"]["animalInfo"] = function () {
  var _0x498860 = {
    aniName: "Giant Scorpion",
    aniCol: "#FF9000",
    skinName: "scorpion",
  };
  _0x498860["upgradeText"] =
    "UPGRADED to " +
    _0x498860["aniName"] +
    "!\nSting and Shiver your prey to death.\n(Press W to Sting)";
  return _0x498860;
};
_0x334efe["prototype"]["getAbilityInfo"] = function (_0x2c2ec3) {
  return {
    abilName: "Sting!\n(Shivers Prey)",
    abilImg: "skins/desert/scorpion/scorpion_ability.png",
  };
};
_0x334efe["prototype"]["getSkinName"] = function () {
  return (
    "desert/scorpion/scorpion" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x334efe["prototype"]["stingerScaleF"] = 0.7;
_0x334efe["prototype"]["stingerOffsetY"] = -0.6;
_0x334efe["prototype"]["poison"] = 0x32;
_0x334efe["prototype"]["clawAnimation"] = null;
_0x334efe["prototype"]["stingAnimation"] = null;
_0x334efe["prototype"]["stingerTailNormal"] = null;
_0x334efe["prototype"]["stingerTail"] = null;
_0x334efe["prototype"]["stingerAttack"] = null;
_0x334efe["prototype"]["stingerAttackFull"] = null;
_0x334efe["prototype"]["stingerNormal"] = null;
_0x334efe["prototype"]["stingerNormalFull"] = null;
_0x334efe["prototype"]["isUsingAbility"] = !0x1;
_0x334efe["prototype"]["drawSkinCustomization"] = function () {
  this["flag_usingAbility"] ||
    ((this["stingAnimation"] = this["clawAnimation"] = null),
    (this["isUsingAbility"] = !0x1));
  !this["isUsingAbility"] &&
    this["flag_eff_aniInClaws"] &&
    ((this["isUsingAbility"] = !0x0), (this["stingAnimation"] = null));
  this["isUsingAbility"] &&
    (null == this["stingAnimation"] &&
      ((this["stingAnimation"] = new _0x26a788(this, 0x1, _0x26a788["bow"], {
        v1: 0x5,
      })),
      (this["stingAnimation"]["onFrameEntered"] = function (_0x25ed69) {
        _0x5cf09b["save"]();
        var _0xc9267a =
            this["forObj"]["skinScale"] * this["forObj"]["stingerScaleF"],
          _0x29c12a = this["forObj"]["rad"];
        _0x5cf09b["drawImage"](
          this["forObj"]["stingerTailAttack"],
          -_0x29c12a * _0xc9267a,
          (-_0x29c12a + _0x29c12a * this["forObj"]["stingerOffsetY"]) *
            _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
          0x2 * (_0x29c12a + _0x29c12a * _0x25ed69) * _0xc9267a,
        );
        _0x5cf09b["drawImage"](
          this["forObj"]["stingerTail"],
          -_0x29c12a * _0xc9267a,
          (-_0x29c12a + _0x29c12a * _0x25ed69) * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
        );
        _0x5cf09b["drawImage"](
          this["forObj"]["stingerAttack"],
          -_0x29c12a * _0xc9267a,
          (-_0x29c12a + _0x29c12a * _0x25ed69) * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
        );
        var _0x21ac58 = _0x1e0ff5(
          (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
          0x5,
          0x1,
          0x1,
        );
        _0x5cf09b["globalAlpha"] =
          Math["max"](0x0, _0x21ac58) * Math["max"](0x0, this["poison"] / 0x64);
        _0x5cf09b["drawImage"](
          this["forObj"]["stingerAttackFull"],
          -_0x29c12a * _0xc9267a,
          (-_0x29c12a + _0x29c12a * _0x25ed69) * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
          0x2 * _0x29c12a * _0xc9267a,
        );
        _0x5cf09b["restore"]();
      })),
    this["stingAnimation"] && this["stingAnimation"]["run"]());
  if (
    (null == this["stingAnimation"] || this["stingAnimation"]["hasStopped"]) &&
    !this["flag_underWater"] &&
    null != this["stingerTailNormal"] &&
    null != this["stingerNormalFull"]
  ) {
    var _0x54142e = this["skinScale"] * this["stingerScaleF"],
      _0x23d41a = this["skinRad"],
      _0x5977a2 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
      _0x4da58 = _0x1e0ff5(_0x5977a2, 1.5, 0x3, 0x2),
      _0x78a77e = _0x1e0ff5(_0x5977a2, 1.5, 0x1, 0x2);
    _0x5cf09b["save"]();
    _0x23d41a = this["rad"] - 0.5 * _0x4da58;
    _0x5cf09b["drawImage"](
      this["stingerTailNormal"],
      -_0x23d41a * _0x54142e,
      (-_0x23d41a + _0x23d41a * this["stingerOffsetY"]) * _0x54142e +
        _0x4da58 * -_0x78a77e,
      0x2 * _0x23d41a * _0x54142e,
      0x2 * _0x23d41a * _0x54142e,
    );
    _0x5977a2 = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    _0x5977a2 = _0x1e0ff5(_0x5977a2, 0x5, 0x1, 0x1);
    _0x5cf09b["globalAlpha"] =
      Math["max"](0x0, _0x5977a2) * Math["max"](0x0, this["poison"] / 0x64);
    _0x5cf09b["drawImage"](
      this["stingerNormalFull"],
      -_0x23d41a * _0x54142e,
      (-_0x23d41a + _0x23d41a * this["stingerOffsetY"]) * _0x54142e +
        _0x4da58 * -_0x78a77e,
      0x2 * _0x23d41a * _0x54142e,
      0x2 * _0x23d41a * _0x54142e,
    );
    _0x5cf09b["restore"]();
  }
};
_0x334efe["prototype"]["tailOffsetY"] = -0.25;
_0x334efe["prototype"]["tailScaleF"] = 1.2;
var _0x223d6e = 0x4,
  _0x4cd5ff = 0.1;
_0x334efe["prototype"]["drawUnderSkinImg"] = function () {
  var _0x20ea04 = _0x16cb24("skins/desert/scorpion/tail_back.png");
  if (_0x20ea04) {
    var _0x54618c = 0x0;
    this["stingAnimation"] &&
      0.5 > this["stingAnimation"]["frame"] &&
      (_0x54618c = 0.3 * -this["stingAnimation"]["frame"]);
    var _0x3be186 = this["skinScale"] * this["tailScaleF"],
      _0x3f0d6a = this["skinRad"];
    _0x5cf09b["drawImage"](
      _0x20ea04,
      -_0x3f0d6a * _0x3be186,
      (-_0x3f0d6a + _0x3f0d6a * this["tailOffsetY"]) * _0x3be186,
      0x2 * _0x3f0d6a * _0x3be186,
      0x2 * (_0x3f0d6a + _0x3f0d6a * _0x54618c) * _0x3be186,
    );
  }
  this["flag_usingAbility"] &&
    !this["flag_underWater"] &&
    (null == this["clawAnimation"] &&
      ((this["clawAnimation"] = new _0x26a788(this, 0.9, _0x26a788["bow"], {
        v1: _0x223d6e,
      })),
      (this["clawAnimation"]["keepLastFrame"] = !0x0),
      (this["clawAnimation"]["onFrameEntered"] = function (_0x1933ce) {
        var _0x54618c = 0x0;
        0.5 > _0x1933ce && (_0x54618c = -_0x1933ce);
        _0x1933ce = "skins/desert/scorpion/arms.png";
        this["forObj"]["flag_eff_aniInClaws"] &&
          (_0x1933ce = "skins/desert/scorpion/arms-grabbed.png");
        if ((_0x1933ce = _0x16cb24(_0x1933ce))) {
          var _0x3be186 =
              this["forObj"]["skinScale"] * this["forObj"]["tailScaleF"],
            _0x3f0d6a = this["forObj"]["skinRad"];
          !this["hasStopped"] && 0.75 > this["timePassed"]
            ? ((_0x4cd5ff = _0x54618c),
              _0x5cf09b["drawImage"](
                _0x1933ce,
                -_0x3f0d6a * _0x3be186,
                (-_0x3f0d6a + _0x3f0d6a * _0x54618c) * _0x3be186,
                0x2 * _0x3f0d6a * _0x3be186,
                0x2 * _0x3f0d6a * _0x3be186,
              ))
            : _0x5cf09b["drawImage"](
                _0x1933ce,
                -_0x3f0d6a * _0x3be186,
                (-_0x3f0d6a + _0x3f0d6a * _0x4cd5ff) * _0x3be186,
                0x2 * _0x3f0d6a * _0x3be186,
                0x2 * _0x3f0d6a * _0x3be186,
              );
        }
      })),
    null != this["clawAnimation"] && this["clawAnimation"]["run"]());
};
_0x334efe["prototype"]["readCustomData_onNewlyVisible"] = function (_0x5d5bba) {
  _0x334efe["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x5d5bba,
  );
  this["readInfo"](_0x5d5bba);
};
_0x334efe["prototype"]["readCustomData_onUpdate"] = function (_0x5c2ea4) {
  _0x334efe["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x5c2ea4,
  );
  this["readInfo"](_0x5c2ea4);
};
_0x334efe["prototype"]["readInfo"] = function (_0x7ce5af) {
  this["poison"] = _0x7ce5af["readUInt8"]();
};
function _0x334efe() {
  _0x334efe["superClass"]["call"](this, cNum_rightClick);
}
_0x334efe["prototype"]["preLoad"] = function () {
  _0x16cb24("skins/desert/scorpion/scorpion1.png");
  this["stingerTailNormal"] = _0x16cb24(
    "skins/desert/scorpion/stinger_normal.png",
  );
  this["stingerTail"] = _0x16cb24("skins/desert/scorpion/stinger_tail.png");
  this["stingerTailAttack"] = _0x16cb24(
    "skins/desert/scorpion/attack_tail.png",
  );
  this["stingerAttack"] = _0x16cb24(
    "skins/desert/scorpion/attack_stinger_dull.png",
  );
  this["stingerAttackFull"] = _0x16cb24(
    "skins/desert/scorpion/attack_stinger_full.png",
  );
  this["stingerNormal"] = _0x16cb24(
    "skins/desert/scorpion/normal_stinger_dull.png",
  );
  this["stingerNormalFull"] = _0x16cb24(
    "skins/desert/scorpion/normal_stinger_full.png",
  );
};
window["GiantScorpion"] = _0x334efe;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x334efe,
  cNum_rightClick,
  a_giantScorpion,
);
_0x589c0f = _0x26202f;
_0x20f82d["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x20f82d["prototype"]["constructor"] = _0x20f82d;
_0x20f82d["superClass"] = _0x589c0f;
_0x20f82d["prototype"]["updateZ"] = function () {
  this["z"] = this["flag_eff_grabbedByFlytrap"]
    ? 0x44c + this["rad"]
    : this["flag_usingAbility"] && 0x2 < this["webState"]
      ? 0x3e8
      : this["flag_eff_isOnSpiderWeb"]
        ? 0x3e8 + this["rad"]
        : 0x3ea;
};
_0x20f82d["prototype"]["animalInfo"] = function () {
  var _0x20587b = {
    aniName: "Blackwidow Spider",
    aniCol: "#FF9000",
    skinName: "desert/vblackwidow/blackwidow",
  };
  _0x20587b["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x20587b["aniName"] +
    "!\nBlackwidow is a sneaky predator. It traps prey in the web and injects sweat poison.\nPress W to spin and throw web.";
  return _0x20587b;
};
_0x20f82d["prototype"]["getAbilityInfo"] = function (_0x234b15) {
  return {
    abilName: "Spin Web & Bite\n(Sweat Prey)",
    abilImg: "skins/desert/blackwidow/blackwidow.png",
  };
};
_0x20f82d["prototype"]["readCustomData_onUpdate"] = function (_0xf2c516) {
  _0x20f82d["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0xf2c516,
  );
  this["readInfo"](_0xf2c516);
};
_0x20f82d["prototype"]["readCustomData_onNewlyVisible"] = function (_0x3b5c8e) {
  _0x20f82d["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x3b5c8e,
  );
  this["readInfo"](_0x3b5c8e);
};
_0x20f82d["prototype"]["webX"] = 0x0;
_0x20f82d["prototype"]["webY"] = 0x0;
_0x20f82d["prototype"]["spiderX"] = 0x0;
_0x20f82d["prototype"]["spiderY"] = 0x0;
_0x20f82d["prototype"]["webState"] = 0x0;
_0x20f82d["prototype"]["readInfo"] = function (_0x4570b4) {
  this["webState"] = _0x4570b4["readUInt8"]();
  if (0x0 == this["webState"])
    ((this["web_nx"] = this["web_ox"] = this["webX"] = this["x"]),
      (this["web_ny"] = this["web_oy"] = this["webY"] = this["y"]),
      (this["spider_ox"] = this["spiderX"] = this["spider_nx"] = this["x"]),
      (this["spider_oy"] = this["spiderY"] = this["spider_ny"] = this["y"]));
  else if (0x0 < this["webState"]) {
    var _0x4a3b8d = _0x4570b4["readUInt16"]() / 0x4,
      _0x2183c0 = _0x4570b4["readUInt16"]() / 0x4;
    this["web_ox"] = this["webX"];
    this["web_oy"] = this["webY"];
    this["web_nx"] = _0x4a3b8d;
    this["web_ny"] = _0x2183c0;
    _0x4a3b8d = _0x4570b4["readUInt16"]() / 0x4;
    _0x4570b4 = _0x4570b4["readUInt16"]() / 0x4;
    this["spider_ox"] = this["spiderX"];
    this["spider_oy"] = this["spiderY"];
    this["spider_nx"] = _0x4a3b8d;
    this["spider_ny"] = _0x4570b4;
  }
};
_0x20f82d["prototype"]["onLerpUpdate"] = function (_0x3ab0b6) {
  0x0 < this["webState"] &&
    ((this["webX"] =
      _0x3ab0b6 * (this["web_nx"] - this["web_ox"]) + this["web_ox"]),
    (this["webY"] =
      _0x3ab0b6 * (this["web_ny"] - this["web_oy"]) + this["web_oy"]),
    (this["spiderX"] =
      _0x3ab0b6 * (this["spider_nx"] - this["spider_ox"]) + this["spider_ox"]),
    (this["spiderY"] =
      _0x3ab0b6 * (this["spider_ny"] - this["spider_oy"]) + this["spider_oy"]));
};
_0x20f82d["prototype"]["beforeCustomDraw"] = function (_0x5840ab) {
  0x0 < this["webState"] &&
    joystickDirArrowAngle == this["id"] &&
    (_0x5cf09b["save"](),
    (_0x5cf09b["strokeStyle"] = "white"),
    (_0x5cf09b["globalAlpha"] = 0.3),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["moveTo"](this["webX"], this["webY"]),
    _0x5cf09b["lineTo"](this["spiderX"], this["spiderY"]),
    _0x5cf09b["stroke"](),
    _0x5cf09b["restore"]());
};
_0x20f82d["prototype"]["getSkinName"] = function () {
  return (
    "desert/blackwidow/blackwidow" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x20f82d["prototype"]["drawSkinCustomization"] = function () {
  if (0x0 == this["webState"] && this["flag_usingAbility"]) {
    var _0x1c3e64 =
      0x1 *
      Math["sin"](
        ((0x2 * Math["PI"]) / 0.75) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
      );
    _0x5cf09b["globalAlpha"] = 0.3;
    _0x2da197(0x0, 1.07 * -this["rad"], 0.07 * this["rad"], "#f2f2f2");
    _0x5cf09b["globalAlpha"] = 0.8 - 0.2 * _0x1c3e64;
    _0x2da197(
      0x0,
      1.07 * -this["rad"],
      0.07 * this["rad"] + (0.05 + _0x1c3e64),
      "#f2f2f2",
    );
  }
};
function _0x20f82d() {
  _0x20f82d["superClass"]["call"](this, cNum_rightClick);
}
window["BlackWidowSpider"] = _0x20f82d;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x20f82d,
  cNum_rightClick,
  a_blackWidow,
);
_0x4c36e0 = _0x25eba4;
_0x589c0f = _0x9928bf;
_0x4c36e0["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c36e0["prototype"]["constructor"] = _0x4c36e0;
_0x4c36e0["superClass"] = _0x589c0f;
_0x25eba4["prototype"]["updateZ"] = function () {
  this["z"] = 0x0 == this["state"] ? 0x2710 : 0x3e8;
};
_0x25eba4["prototype"]["webAlpha"] = 0.5;
_0x25eba4["prototype"]["customDraw"] = function (_0x4adbf9) {
  _0x5cf09b["save"]();
  if (0x0 < this["state"]) {
    _0x4adbf9 = _0x16cb24("img/spiderWeb.png");
    var _0x102128 = this["rad"];
    _0x4adbf9 &&
      (_0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = this["webAlpha"]),
      _0x5cf09b["drawImage"](
        _0x4adbf9,
        -_0x102128,
        -_0x102128,
        0x2 * _0x102128,
        0x2 * _0x102128,
      ),
      _0x5cf09b["restore"]());
  }
  _0x5cf09b["restore"]();
};
_0x25eba4["prototype"]["state"] = 0x0;
_0x25eba4["prototype"]["spiderX"] = 0x0;
_0x25eba4["prototype"]["spiderY"] = 0x0;
_0x25eba4["prototype"]["readCustomData_onUpdate"] = function (_0x21fb22) {
  _0x25eba4["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x21fb22,
  );
  this["readInfo"](_0x21fb22);
};
_0x25eba4["prototype"]["readCustomData_onNewlyVisible"] = function (_0x8bcedc) {
  _0x25eba4["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x8bcedc,
  );
  this["readInfo"](_0x8bcedc);
};
_0x25eba4["prototype"]["readInfo"] = function (_0x2b881b) {
  this["state"] = _0x2b881b["readUInt8"]();
  _0x2b881b = _0x2b881b["readUInt8"]() / 0x64;
  _0x2b881b < this["webAlpha"] && (this["webAlpha"] = _0x2b881b);
};
function _0x25eba4() {
  _0x25eba4["superClass"]["call"](this);
}
window["BlackwidowWeb"] = _0x25eba4;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x25eba4,
  o_abilityGObj,
  ability_blackWidow,
);
_0x589c0f = _0x26202f;
_0x4f8875["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4f8875["prototype"]["constructor"] = _0x4f8875;
_0x4f8875["superClass"] = _0x589c0f;
_0x4f8875["prototype"]["skinFolder"] = function () {
  return "desert/";
};
_0x4f8875["prototype"]["animalInfo"] = function () {
  var _0x268d50 = {
    aniName: "Pterodactyl",
    aniCol: "#FF9000",
  };
  _0x268d50["skinName"] = this["skinFolder"]() + "/pterodactyl/pterodactyl";
  _0x268d50["upgradeText"] =
    "UPGRADED to " +
    _0x268d50["aniName"] +
    "!\nFly and dive onto prey to pick it up.";
  return _0x268d50;
};
_0x4f8875["prototype"]["getHead"] = function (_0x1602a4, _0x5a6774) {
  return (
    "skins/" +
    this["skinFolder"]() +
    "/" +
    _0x1602a4 +
    "/" +
    _0x1602a4 +
    "_head.png"
  );
};
_0x4f8875["prototype"]["getSkinName"] = function () {
  var _0x1055e7 = this["skinFolder"]() + "/pterodactyl/pterodactyl";
  return (_0x1055e7 =
    0x4 == this["specType"]
      ? _0x1055e7 + "4"
      : _0x1055e7 + (0x0 == this["specType"] ? "" : 0x1));
};
_0x4f8875["prototype"]["getWing"] = function (_0x26c1c8, _0x3f48a3) {
  this["flag_flying"] || (_0x3f48a3 = _0x3f48a3 + "" + _0x3f48a3);
  return (
    "skins/" +
    this["skinFolder"]() +
    "/" +
    _0x26c1c8 +
    "/" +
    _0x26c1c8 +
    "_wing" +
    _0x3f48a3 +
    "_nohand.png"
  );
};
_0x4f8875["prototype"]["getWingBone"] = function (_0x483de1, _0xc9f6a6) {
  this["flag_flying"] || (_0xc9f6a6 = _0xc9f6a6 + "" + _0xc9f6a6);
  return (
    "skins/" +
    this["skinFolder"]() +
    "/" +
    _0x483de1 +
    "/" +
    _0x483de1 +
    "_wing" +
    _0xc9f6a6 +
    "_bones.png"
  );
};
_0x4f8875["prototype"]["getHand"] = function (_0xd8c31f, _0x183504) {
  this["flag_flying"] || (_0x183504 = _0x183504 + "" + _0x183504);
  this["isGliding"] && (_0x183504 += "3");
  return (
    "skins/" +
    this["skinFolder"]() +
    "/" +
    _0xd8c31f +
    "/" +
    _0xd8c31f +
    "_hand" +
    _0x183504 +
    ".png"
  );
};
_0x4f8875["prototype"]["biteStart"] = 0x0;
_0x4f8875["prototype"]["flaps"] = 0x0;
_0x4f8875["prototype"]["flapsMod"] = 0x5;
_0x4f8875["prototype"]["countFlap"] = !0x0;
_0x4f8875["prototype"]["canFlap"] = !_0x525408;
_0x4f8875["prototype"]["resumeFlapT"] = 0x0;
_0x4f8875["prototype"]["lastFlapFrame"] = 0x0;
_0x4f8875["prototype"]["flapSpeed"] = 0x1;
_0x4f8875["prototype"]["flapAmount"] = 0.2;
_0x4f8875["prototype"]["r"] = 22.5;
_0x4f8875["prototype"]["ax"] = 0x0;
_0x4f8875["prototype"]["ay"] = 0x1;
_0x4f8875["prototype"]["ww"] = 0x4;
_0x4f8875["prototype"]["wh"] = 2.5;
_0x4f8875["prototype"]["ax2"] = 0x1;
_0x4f8875["prototype"]["rf"] = -0x2;
_0x4f8875["prototype"]["erf"] = 11.5;
_0x4f8875["prototype"]["erf_gliding"] = 0x1e;
_0x4f8875["prototype"]["lx"] = -0.05;
_0x4f8875["prototype"]["famt"] = 0.5;
_0x4f8875["prototype"]["yf"] = 0.15;
_0x4f8875["prototype"]["xf"] = -0.2;
_0x4f8875["prototype"]["legScale"] = 1.15;
_0x4f8875["prototype"]["handPerc"] = 0.9;
_0x4f8875["prototype"]["handWF"] = 0x0;
_0x4f8875["prototype"]["set"] = !0x1;
_0x4f8875["prototype"]["wOffset"] = 0.1;
_0x4f8875["prototype"]["headF"] = 0.5;
_0x4f8875["prototype"]["headFDisp"] = -0.6;
_0x4f8875["prototype"]["headScale"] = 0.8;
_0x4f8875["prototype"]["headX"] = 0.225;
_0x4f8875["prototype"]["drawLegs"] = function () {
  var _0x2ed241 = 0x1f4 / 0x154,
    _0x4da25f = this["flag_eff_aniInClaws"] ? "legs2" : "legs";
  if (
    (_0x4da25f = _0x16cb24(
      "skins/" + this["skinFolder"]() + "/pterodactyl/" + _0x4da25f + ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0x1de3bc = this["rad"],
      _0x2ed241 = _0x2ed241 * this["legScale"];
    _0x5cf09b["drawImage"](
      _0x4da25f,
      -_0x1de3bc * _0x2ed241,
      (-_0x1de3bc + _0x1de3bc * this["lx"]) * _0x2ed241,
      0x2 * _0x1de3bc * _0x2ed241,
      0x2 * _0x1de3bc * _0x2ed241,
    );
    _0x5cf09b["restore"]();
  }
};
_0x4f8875["prototype"]["drawUnderSkinImg"] = function () {
  this["flag_usingAbility"] &&
    (this["drawWing"](this["frame"], 0x1),
    this["drawWing"](this["frame"], 0x2));
  0x2 == this["specType"] && this["drawLegs"]();
};
_0x4f8875["prototype"]["drawSkinCustomization"] = function () {
  if (this["flag_usingAbility"]) {
    this["drawBone"](this["frame"], 0x1);
    this["drawBone"](this["frame"], 0x2);
    this["drawHand"](this["frame"], 0x1);
    this["drawHand"](this["frame"], 0x2);
    var _0x784a3 = 0x1f4 / 0x154,
      _0x3b1877 = this["getHead"]("pterodactyl", !0x1);
    if ((_0x3b1877 = _0x16cb24(_0x3b1877))) {
      _0x5cf09b["save"]();
      var _0x784a3 = _0x784a3 + -(0.1 * this["headF"]) * this["frame"],
        _0x32c3ab = this["rad"];
      _0x5cf09b["drawImage"](
        _0x3b1877,
        -_0x32c3ab * _0x784a3,
        (-_0x32c3ab +
          _0x32c3ab * (0.3 + (this["frame"] / 0xa) * this["headFDisp"]) +
          this["headF"] * this["frame"]) *
          _0x784a3,
        0x2 * _0x32c3ab * _0x784a3,
        0x2 * _0x32c3ab * _0x784a3,
      );
      _0x5cf09b["restore"]();
    }
  } else if (
    ((_0x3b1877 = this["getHead"]("pterodactyl", !0x1)),
    (_0x3b1877 = _0x16cb24(_0x3b1877)))
  )
    ((_0x784a3 = (0x1f4 / 0x154) * this["headScale"]),
      _0x5cf09b["save"](),
      (_0x32c3ab = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x3b1877,
        -_0x32c3ab * _0x784a3,
        (-_0x32c3ab + _0x32c3ab * this["headX"]) * _0x784a3,
        0x2 * _0x32c3ab * _0x784a3,
        0x2 * _0x32c3ab * _0x784a3,
      ),
      _0x5cf09b["restore"]());
};
_0x4f8875["prototype"]["drawWing"] = function (_0x55c863, _0x2de32b) {
  var _0x5e0ec8 = 0x1 == _0x2de32b ? 0x1 : -0x1,
    _0x57bb03 = _0x16cb24(this["getWing"]("pterodactyl", _0x2de32b));
  if (_0x57bb03) {
    var _0x18ddd9 = -(-0.2 + _0x55c863) * _0x52a3b5(_0x5e0ec8 * this["r"]),
      _0x14499b = 0.8 * this["rad"],
      _0x107252 = this["rad"],
      _0x19ac67 = _0x14499b * this["ww"],
      _0x14499b = _0x14499b * this["wh"],
      _0x308640 = 0x1 == _0x2de32b ? this["ax"] : this["ax2"],
      _0x1fc45c = this["ay"] + this["yf"] * _0x55c863;
    _0x5cf09b["save"]();
    _0x18ddd9 *= this["rf"];
    _0x5cf09b["rotate"](
      _0x52a3b5(
        _0x5e0ec8 * (this["isGliding"] ? this["erf_gliding"] : this["erf"]),
      ) + _0x18ddd9,
    );
    _0x5cf09b["drawImage"](
      _0x57bb03,
      0x0 +
        _0x19ac67 * -_0x308640 +
        _0x55c863 * _0x19ac67 * _0x5e0ec8 * this["wOffset"],
      _0x107252 + _0x14499b * -_0x1fc45c,
      _0x19ac67,
      _0x14499b,
    );
    _0x5cf09b["restore"]();
  }
};
_0x4f8875["prototype"]["drawBone"] = function (_0x58dbfe, _0x41b98d) {
  var _0x31ed56 = _0x16cb24(this["getWingBone"]("pterodactyl", _0x41b98d)),
    _0x4d2df7 = 0x1 == _0x41b98d ? 0x1 : -0x1;
  if (_0x31ed56) {
    var _0x20147a = -(-0.2 + _0x58dbfe) * _0x52a3b5(_0x4d2df7 * this["r"]),
      _0x4bd7dd = 0.8 * this["rad"],
      _0x2d3983 = this["rad"],
      _0x50daaf = _0x4bd7dd * this["ww"],
      _0x4bd7dd = _0x4bd7dd * this["wh"],
      _0x3cd398 = 0x1 == _0x41b98d ? this["ax"] : this["ax2"],
      _0x4c57a2 = this["ay"] + this["yf"] * _0x58dbfe;
    _0x5cf09b["save"]();
    _0x20147a *= this["rf"];
    _0x5cf09b["rotate"](
      _0x52a3b5(
        _0x4d2df7 * (this["isGliding"] ? this["erf_gliding"] : this["erf"]),
      ) + _0x20147a,
    );
    _0x5cf09b["drawImage"](
      _0x31ed56,
      0x0 +
        _0x50daaf * -_0x3cd398 +
        _0x58dbfe * _0x50daaf * _0x4d2df7 * this["wOffset"],
      _0x2d3983 + _0x4bd7dd * -_0x4c57a2,
      _0x50daaf,
      _0x4bd7dd,
    );
    _0x5cf09b["restore"]();
  }
};
var _0x55b889 = 0x0;
_0x4f8875["prototype"]["drawHand"] = function (_0x47de07, _0x18748b) {
  var _0x514bce = 0x1 == _0x18748b ? 0x1 : -0x1,
    _0x373545 = _0x16cb24(this["getHand"]("pterodactyl", _0x18748b));
  if (_0x373545) {
    var _0xf1c4b6 = -(-0.2 + _0x47de07) * _0x52a3b5(_0x514bce * this["r"]),
      _0x3b9899 = 0.8 * this["rad"],
      _0x39ae5b = this["rad"],
      _0x56a4f4 = _0x3b9899 * this["ww"],
      _0x3b9899 =
        _0x3b9899 * this["wh"] +
        (this["flag_flying"] ? 0x0 : this["wh"] * _0x55b889),
      _0x33eac2 =
        (0x1 == _0x514bce ? this["ax"] : this["ax2"]) +
        _0x514bce * this["xf"] * _0x47de07,
      _0xb26b0d = this["ay"] + this["yf"] * _0x47de07,
      _0xf1c4b6 = _0xf1c4b6 * this["rf"],
      _0x5a70f1 = this["isGliding"] ? this["erf_gliding"] : this["erf"];
    _0x5cf09b["save"]();
    this["drawImage"](
      _0x373545,
      0x0 + _0x56a4f4 * -_0x33eac2,
      _0x39ae5b + _0x3b9899 * -_0xb26b0d,
      _0x56a4f4 + _0x56a4f4 * _0x514bce * this["handWF"],
      _0x3b9899,
      _0x52a3b5(_0x514bce * _0x5a70f1) + _0xf1c4b6,
    );
    _0x5cf09b["restore"]();
  }
};
_0x4f8875["prototype"]["frame"] = 0x0;
_0x4f8875["prototype"]["lastFlapFrame"] = 0x0;
_0x4f8875["prototype"]["getFrame"] = function () {
  !this["canFlap"] &&
    this["flag_flying"] &&
    _0x2d5a16 > this["resumeFlapT"] &&
    (this["canFlap"] = !0x0);
  var _0x4da0ca = (_0x2d5a16 - this["spawnTime"]) / 0x3e8,
    _0x4da0ca =
      !_0x525408 && this["canFlap"]
        ? _0x1e0ff5(
            _0x4da0ca,
            this["flapSpeed"],
            this["flapAmount"] * this["handPerc"],
            0x2,
          )
        : this["birdNoAnimationFlyWingAngle"];
  this["flag_flying"] && 0x0 > _0x4da0ca && this["countFlap"]
    ? ((this["countFlap"] = !0x1),
      this["flaps"]++,
      0x0 == this["flaps"] % this["flapsMod"] &&
        ((this["lastFlapFrame"] = _0x4da0ca),
        (this["canFlap"] = !0x1),
        (this["resumeFlapT"] = +new Date() + 0x5dc)))
    : 0x0 < _0x4da0ca && !this["countFlap"] && (this["countFlap"] = !0x0);
  this["canFlap"]
    ? (this["lastFlapFrame"] = _0x4da0ca)
    : (_0x4da0ca = this["lastFlapFrame"]);
  return _0x4da0ca;
};
_0x4f8875["prototype"]["beforeCustomDraw"] = function () {
  this["flag_usingAbility"] &&
    (this["flag_flying"] || this["set"]
      ? this["flag_flying"] &&
        this["set"] &&
        ((this["set"] = !0x1),
        (this["r"] = 22.5),
        (this["erf"] = 11.5),
        (this["ww"] = 4.5))
      : ((this["set"] = !0x0),
        (this["r"] = 11.25),
        (this["erf"] = 5.75),
        (this["ww"] = 3.5)),
    (this["flapAmount"] = this["isGliding"] ? 0x0 : this["famt"]),
    (this["frame"] = this["getFrame"]()));
};
_0x4f8875["prototype"]["getAbilityInfo"] = function (_0x3bc994) {
  _0x3bc994 = {
    abilName: "Dive\x20Attack\x0a(Fly\x20with\x20Prey)",
  };
  _0x3bc994["abilImg"] =
    "skins/" + this["skinFolder"]() + "/pterodactyl/pterodactyl_ability.png";
  return _0x3bc994;
};
_0x4f8875["prototype"]["isGliding"] = !0x1;
_0x4f8875["prototype"]["readCustomData_onNewlyVisible"] = function (_0x12006d) {
  _0x4f8875["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x12006d,
  );
  this["readInfo"](_0x12006d);
};
_0x4f8875["prototype"]["readCustomData_onUpdate"] = function (_0x289d3b) {
  _0x4f8875["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x289d3b,
  );
  this["readInfo"](_0x289d3b);
};
_0x4f8875["prototype"]["readInfo"] = function (_0x21ae13) {
  this["isGliding"] = 0x1 == _0x21ae13["readUInt8"]();
};
function _0x4f8875() {
  _0x4f8875["superClass"]["call"](this, cNum_rightClick);
}
window["Pterodactyl"] = _0x4f8875;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x4f8875,
  cNum_rightClick,
  a_pterodactyl,
);
_0x589c0f = _0x26202f;
_0x36fab6["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x36fab6["prototype"]["constructor"] = _0x36fab6;
_0x36fab6["superClass"] = _0x589c0f;
_0x36fab6["prototype"]["animalInfo"] = function () {
  var _0x5dfbac = {
    aniName: "Bullet Ant",
    aniCol: "#FF9000",
    skinName: "desert/bulletant/bulletant",
  };
  _0x5dfbac["upgradeText"] =
    "UPGRADED to " +
    _0x5dfbac["aniName"] +
    "!\nHold 'W' to pick anything and take to your Anthill.";
  return _0x5dfbac;
};
var headF = 0x1;
_0x36fab6["prototype"]["drawSkinCustomization"] = function () {
  var _0x2ddb18 = _0x16cb24("skins/desert/bulletant/head.png");
  if (_0x2ddb18) {
    var _0x4a3819 = 1.2 * this["skinScale"],
      _0x5e3cc4 = this["skinRad"];
    _0x5cf09b["drawImage"](
      _0x2ddb18,
      -_0x5e3cc4 * _0x4a3819,
      (-_0x5e3cc4 + 0.3 * _0x5e3cc4) * _0x4a3819,
      0x2 * _0x5e3cc4 * _0x4a3819,
      0x2 * _0x5e3cc4 * _0x4a3819,
    );
  }
};
var abdo = -0.7;
_0x36fab6["prototype"]["drawUnderSkinImg"] = function () {
  var _0xa0c412 = _0x16cb24("skins/desert/bulletant/abdomen.png");
  if (_0xa0c412) {
    var _0x1d6040 = 0.9 * this["skinScale"],
      _0x38b0a4 = this["skinRad"];
    _0x5cf09b["drawImage"](
      _0xa0c412,
      -_0x38b0a4 * _0x1d6040,
      (-_0x38b0a4 + _0x38b0a4 * abdo) * _0x1d6040,
      0x2 * _0x38b0a4 * _0x1d6040,
      0x2 * _0x38b0a4 * _0x1d6040,
    );
  }
};
_0x36fab6["prototype"]["getSkinName"] = function () {
  return "desert/bulletant/body";
};
function _0x36fab6() {
  _0x36fab6["superClass"]["call"](this, cNum_rightClick);
}
window["BulletAnt"] = _0x36fab6;
_0x30ffd8["setCustomClassForGameObjType"](
  _0x36fab6,
  cNum_rightClick,
  a_bulletAnt,
);
_0x589c0f = _0x297890;
_0x1e8fca["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x1e8fca["prototype"]["constructor"] = _0x1e8fca;
_0x1e8fca["superClass"] = _0x589c0f;
_0x1e8fca["prototype"]["FlytrapType"] = 0x0;
_0x1e8fca["prototype"]["updateZ"] = function () {
  this["z"] = 0x2 * this["rad"];
};
_0x1e8fca["prototype"]["getSkinFolder"] = function (_0x2fb698) {
  return "desert/flytrap";
};
_0x1e8fca["prototype"]["customDraw"] = function (_0x2259b2) {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0x1;
  if ((_0x2259b2 = _0x16cb24("img/" + this["getSkinFolder"]() + "/base.png"))) {
    var _0x4586f3 = 1.25 * this["rad"];
    _0x5cf09b["drawImage"](
      _0x2259b2,
      -_0x4586f3,
      -_0x4586f3,
      0x2 * _0x4586f3,
      0x2 * _0x4586f3,
    );
  }
  _0x5cf09b["restore"]();
};
function _0x1e8fca() {
  _0x1e8fca["superClass"]["call"](this, o_flytrap);
  this["drawEffectScale_Slow"] = !0x0;
}
window["Flytrap"] = _0x1e8fca;
_0x30ffd8["setCustomClassForGameObjType"](_0x1e8fca, o_flytrap);
_0x589c0f = _0x297890;
_0x2d55ed["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x2d55ed["prototype"]["constructor"] = _0x2d55ed;
_0x2d55ed["superClass"] = _0x589c0f;
_0x2d55ed["prototype"]["FlytrapMouthType"] = 0x0;
_0x2d55ed["prototype"]["updateZ"] = function () {
  this["z"] = 0x64 + this["rad"];
};
var fta = 0x8c,
  stemX = 1.25,
  stemY = 2.5,
  stemW = 1.25,
  stemH = 1.5,
  stemA = 0xb4,
  xdd = 1.5,
  topD = 0x1,
  botD = 0x1,
  topA = 0x0,
  botA = 0x0,
  mouthA = -0xa0,
  stemF = 0x1,
  adiff = 0x0;
_0x2d55ed["prototype"]["topA"] = 0xb4;
_0x2d55ed["prototype"]["botA"] = 0xb4;
_0x2d55ed["prototype"]["distBeforeAttack"] = 0x0;
_0x2d55ed["prototype"]["maxDist"] = 0x0;
_0x2d55ed["prototype"]["distCovered"] = 0x0;
_0x2d55ed["prototype"]["isAttacking"] = !0x1;
_0x2d55ed["prototype"]["isMouthClosed"] = !0x1;
_0x2d55ed["prototype"]["grabbedAni"] = !0x1;
_0x2d55ed["prototype"]["getSkinFolder"] = function (_0x75ace9) {
  return "desert/flytrap";
};
_0x2d55ed["prototype"]["beforeCustomDraw"] = function (_0x4bac72) {
  if (
    !this["dead"] &&
    (_0x4bac72 = _0x16cb24(
      "img/" + this["getSkinFolder"]() + "/mouth/stem.png",
    ))
  ) {
    var _0x3e5618 = this["rad"];
    _0x5cf09b["save"]();
    _0x5cf09b["translate"](this["anchor_x"], this["anchor_y"]);
    _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(stemA));
    var _0x2e1d93 = _0x2ad7b3(
      {
        x: this["x"],
        y: this["y"],
      },
      {
        x: this["anchor_x"],
        y: this["anchor_y"],
      },
    );
    _0x5cf09b["drawImage"](
      _0x4bac72,
      -_0x3e5618 * stemX,
      -_0x3e5618,
      0x2 * _0x3e5618 * stemW,
      0x2 * _0x3e5618 + _0x2e1d93,
    );
    _0x5cf09b["restore"]();
  }
};
_0x2d55ed["prototype"]["customDraw"] = function (_0xe09c10) {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0x1;
  _0xe09c10 = "bottom" + (this["isKillable"] ? "_e" : "");
  if (
    (_0xe09c10 = _0x16cb24(
      "img/" + this["getSkinFolder"]() + "/mouth/" + _0xe09c10 + ".png",
    ))
  ) {
    var _0x39784d = this["rad"];
    _0x5cf09b["save"]();
    _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(this["botA"]));
    _0x5cf09b["drawImage"](
      _0xe09c10,
      -_0x39784d * botD,
      -_0x39784d * botD,
      0x2 * _0x39784d,
      0x2 * _0x39784d,
    );
    _0x5cf09b["restore"]();
  }
  !this["grabbedAni"] &&
    ((_0xe09c10 = this["isMouthClosed"] ? "closed" : "top"),
    (_0xe09c10 = _0x16cb24(
      "img/" + this["getSkinFolder"]() + "/mouth/" + _0xe09c10 + ".png",
    ))) &&
    ((_0x39784d = this["rad"]),
    _0x5cf09b["save"](),
    _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(this["topA"])),
    _0x5cf09b["drawImage"](
      _0xe09c10,
      -_0x39784d * topD,
      -_0x39784d * topD,
      0x2 * _0x39784d,
      0x2 * _0x39784d,
    ),
    _0x5cf09b["restore"]());
  _0x5cf09b["restore"]();
};
function _0x4b4da2() {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = 0.5;
  this["drawOutlinedCircle"]("", "cyan");
  _0x5cf09b["globalAlpha"] = 0x1;
  var _0x3368e9 = _0x16cb24(
    "img/" + this["getSkinFolder"]() + "/mouth/stem.png",
  );
  if (_0x3368e9) {
    var _0x282c4c = this["rad"];
    _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(0x8c));
    _0x5cf09b["drawImage"](
      _0x3368e9,
      1.5 * -_0x282c4c,
      1.5 * -_0x282c4c * 1.2,
      0x2 * _0x282c4c,
      0x2 * _0x282c4c,
    );
  }
  _0x3368e9 = "bottom" + (this["isKillable"] ? "_e" : "");
  if (
    (_0x3368e9 = _0x16cb24(
      "img/" + this["getSkinFolder"]() + "/mouth/" + _0x3368e9 + ".png",
    ))
  ) {
    var _0x282c4c = this["rad"],
      _0x2554f1 = 0x78 * this["specType"];
    _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(_0x2554f1 + -0xa0));
    _0x5cf09b["drawImage"](
      _0x3368e9,
      0.85 * -_0x282c4c,
      0.85 * -_0x282c4c,
      0x2 * _0x282c4c,
      0x2 * _0x282c4c,
    );
  }
  if (
    (_0x3368e9 = _0x16cb24("img/" + this["getSkinFolder"]() + "/mouth/top.png"))
  )
    ((_0x282c4c = this["rad"]),
      (_0x2554f1 = 0x78 * this["specType"]),
      _0x5cf09b["rotate"](this["angle"] - _0x52a3b5(_0x2554f1 + -0xa0)),
      _0x5cf09b["drawImage"](
        _0x3368e9,
        0.85 * -_0x282c4c,
        0.85 * -_0x282c4c,
        0x2 * _0x282c4c,
        0x2 * _0x282c4c,
      ));
  _0x5cf09b["restore"]();
}
_0x2d55ed["prototype"]["readCustomData_onNewlyVisible"] = function (_0x2de87b) {
  _0x2d55ed["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x2de87b,
  );
  this["readInfo"](_0x2de87b, !0x0);
};
_0x2d55ed["prototype"]["readCustomData_onUpdate"] = function (_0x31bb3a) {
  _0x2d55ed["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x31bb3a,
  );
  this["readInfo"](_0x31bb3a, !0x1);
};
_0x2d55ed["prototype"]["readInfo"] = function (_0x5009b7, _0x3235b0) {
  this["isAttacking"] = 0x1 == _0x5009b7["readUInt8"]();
  this["isMouthClosed"] = 0x1 == _0x5009b7["readUInt8"]();
  this["grabbedAni"] = 0x1 == _0x5009b7["readUInt8"]();
  this["isKillable"] = 0x1 == _0x5009b7["readUInt8"]();
  _0x3235b0 &&
    ((this["anchor_x"] = _0x5009b7["readUInt16"]() / 0x4),
    (this["anchor_y"] = _0x5009b7["readUInt16"]() / 0x4));
};
function _0x2d55ed() {
  _0x2d55ed["superClass"]["call"](this, o_flytrapMouth);
  this["doesDrawEffectScale"] = this["drawEffectScale_Slow"] = !0x0;
}
window["FlytrapMouth"] = _0x2d55ed;
_0x30ffd8["setCustomClassForGameObjType"](_0x2d55ed, o_flytrapMouth);
_0x589c0f = _0x297890;
_0x44979a["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x44979a["prototype"]["constructor"] = _0x44979a;
_0x44979a["superClass"] = _0x589c0f;
_0x44979a["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x44979a["prototype"]["customDraw"] = function (_0x244099) {
  _0x244099 = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x244099 = _0x16cb24(
      "img/desert/food/aloevera/aloeveraleaf" + _0x244099 + ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0x4f74ca = 1.2 * this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x244099,
      -_0x4f74ca,
      -_0x4f74ca,
      0x2 * _0x4f74ca,
      0x2 * _0x4f74ca,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x44979a() {
  _0x44979a["superClass"]["call"](this, o_aloeveraLeaf);
  this["doesDrawEffectScale"] = !0x0;
}
window["AloeveraLeaf"] = _0x44979a;
_0x30ffd8["setCustomClassForGameObjType"](_0x44979a, o_aloeveraLeaf);
_0x589c0f = _0x297890;
_0x157d4d["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x157d4d["prototype"]["constructor"] = _0x157d4d;
_0x157d4d["superClass"] = _0x589c0f;
_0x157d4d["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x157d4d["prototype"]["customDraw"] = function (_0xf94fa0) {
  _0xf94fa0 = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0xf94fa0 = _0x16cb24(
      "img/desert/food/aloevera/aloevera" + _0xf94fa0 + ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0x65e748 = 1.15 * this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0xf94fa0,
      -_0x65e748,
      -_0x65e748,
      0x2 * _0x65e748,
      0x2 * _0x65e748,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x157d4d() {
  _0x157d4d["superClass"]["call"](this, o_aloeveraPlant);
  this["doesDrawEffectScale"] = this["drawEffectScale_Slow"] = !0x0;
}
window["AloeveraPlant"] = _0x157d4d;
_0x30ffd8["setCustomClassForGameObjType"](_0x157d4d, o_aloeveraPlant);
_0x589c0f = _0x297890;
_0x3427fd["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3427fd["prototype"]["constructor"] = _0x3427fd;
_0x3427fd["superClass"] = _0x589c0f;
_0x3427fd["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x3427fd["prototype"]["customDraw"] = function (_0x5d0062) {
  _0x5d0062 = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x5d0062 = _0x16cb24(
      "img/desert/food/cactus/cactus" + _0x5d0062 + ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0x3feccc = 1.15 * this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x5d0062,
      -_0x3feccc,
      -_0x3feccc,
      0x2 * _0x3feccc,
      0x2 * _0x3feccc,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x3427fd() {
  _0x3427fd["superClass"]["call"](this, o_cactus);
  this["doesDrawEffectScale"] = this["drawEffectScale_Slow"] = !0x0;
}
window["Cactus"] = _0x3427fd;
_0x30ffd8["setCustomClassForGameObjType"](_0x3427fd, o_cactus);
_0x589c0f = _0x297890;
_0x5c3cd5["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5c3cd5["prototype"]["constructor"] = _0x5c3cd5;
_0x5c3cd5["superClass"] = _0x589c0f;
_0x5c3cd5["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x5c3cd5["prototype"]["customDraw"] = function (_0x28329e) {
  _0x28329e =
    "img/desert/food/cactuspear/cactuspear" +
    (this["isEdibleOutlined"]() ? "_e" : "") +
    ".png";
  if ((_0x28329e = _0x16cb24(_0x28329e))) {
    _0x5cf09b["save"]();
    var _0x45fbf4 = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x28329e,
      -_0x45fbf4,
      -_0x45fbf4,
      0x2 * _0x45fbf4,
      0x2 * _0x45fbf4,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x5c3cd5() {
  _0x5c3cd5["superClass"]["call"](this, o_cactusPear);
  this["doesDrawEffectScale"] = !0x0;
}
window["CactusPear"] = _0x5c3cd5;
_0x30ffd8["setCustomClassForGameObjType"](_0x5c3cd5, o_cactusPear);
_0x589c0f = _0x297890;
_0x485ece["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x485ece["prototype"]["constructor"] = _0x485ece;
_0x485ece["superClass"] = _0x589c0f;
_0x485ece["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x485ece["prototype"]["customDraw"] = function (_0x3cb9b6) {
  _0x3cb9b6 = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x3cb9b6 = _0x16cb24("img/desert/food/date/date" + _0x3cb9b6 + ".png"))
  ) {
    _0x5cf09b["save"]();
    var _0x52e17f = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x3cb9b6,
      -_0x52e17f,
      -_0x52e17f,
      0x2 * _0x52e17f,
      0x2 * _0x52e17f,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x485ece() {
  _0x485ece["superClass"]["call"](this, o_dateFruit);
  this["doesDrawEffectScale"] = !0x0;
}
window["DateFruit"] = _0x485ece;
_0x30ffd8["setCustomClassForGameObjType"](_0x485ece, o_dateFruit);
_0x589c0f = _0x297890;
_0x59241f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x59241f["prototype"]["constructor"] = _0x59241f;
_0x59241f["superClass"] = _0x589c0f;
_0x59241f["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x59241f["prototype"]["customDraw"] = function (_0x14550c) {
  _0x14550c = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x14550c = _0x16cb24(
      "img/desert/food/mango/" +
        this["specType"] +
        "/" +
        ("mango" + _0x14550c) +
        ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0x2c86d9 = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x14550c,
      -_0x2c86d9,
      -_0x2c86d9,
      0x2 * _0x2c86d9,
      0x2 * _0x2c86d9,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x59241f() {
  _0x59241f["superClass"]["call"](this, o_mango);
  this["doesDrawEffectScale"] = !0x0;
}
window["Mango"] = _0x59241f;
_0x30ffd8["setCustomClassForGameObjType"](_0x59241f, o_mango);
_0x589c0f = _0x297890;
_0x4c766f["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x4c766f["prototype"]["constructor"] = _0x4c766f;
_0x4c766f["superClass"] = _0x589c0f;
_0x4c766f["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x4c766f["prototype"]["customDraw"] = function (_0x170074) {
  _0x170074 = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x170074 = _0x16cb24("img/desert/food/melon/melon" + _0x170074 + ".png"))
  ) {
    _0x5cf09b["save"]();
    var _0x877310 = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x170074,
      -_0x877310,
      -_0x877310,
      0x2 * _0x877310,
      0x2 * _0x877310,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x4c766f() {
  _0x4c766f["superClass"]["call"](this, o_melon);
  this["doesDrawEffectScale"] = !0x0;
}
window["Melon"] = _0x4c766f;
_0x30ffd8["setCustomClassForGameObjType"](_0x4c766f, o_melon);
_0x589c0f = _0x297890;
_0x3479da["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3479da["prototype"]["constructor"] = _0x3479da;
_0x3479da["superClass"] = _0x589c0f;
_0x3479da["prototype"]["updateZ"] = function () {
  this["z"] = this["rad"];
};
_0x3479da["prototype"]["customDraw"] = function (_0x543732) {
  _0x543732 =
    "img/desert/food/melonslice/melonslice" +
    (this["isEdibleOutlined"]() ? "_e" : "") +
    ".png";
  if ((_0x543732 = _0x16cb24(_0x543732))) {
    _0x5cf09b["save"]();
    var _0x4c8daf = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x543732,
      -_0x4c8daf,
      -_0x4c8daf,
      0x2 * _0x4c8daf,
      0x2 * _0x4c8daf,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x3479da() {
  _0x3479da["superClass"]["call"](this, o_melonSlice);
  this["doesDrawEffectScale"] = !0x0;
}
window["MelonSlice"] = _0x3479da;
_0x30ffd8["setCustomClassForGameObjType"](_0x3479da, o_melonSlice);
_0x589c0f = _0x297890;
_0x481286["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x481286["prototype"]["constructor"] = _0x481286;
_0x481286["superClass"] = _0x589c0f;
_0x481286["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x481286["prototype"]["customDraw"] = function (_0x71493e) {
  _0x71493e = this["isEdibleOutlined"]() ? "_e" : "";
  if (
    (_0x71493e = _0x16cb24(
      "img/desert/food/orange/orange" + _0x71493e + ".png",
    ))
  ) {
    _0x5cf09b["save"]();
    var _0xa6b5c5 = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x71493e,
      -_0xa6b5c5,
      -_0xa6b5c5,
      0x2 * _0xa6b5c5,
      0x2 * _0xa6b5c5,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x481286() {
  _0x481286["superClass"]["call"](this, o_orange);
  this["doesDrawEffectScale"] = !0x0;
}
window["Orange"] = _0x481286;
_0x30ffd8["setCustomClassForGameObjType"](_0x481286, o_orange);
_0x589c0f = _0x297890;
_0x231b92["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x231b92["prototype"]["constructor"] = _0x231b92;
_0x231b92["superClass"] = _0x589c0f;
_0x231b92["prototype"]["updateZ"] = function () {
  this["z"] = 0x3ed;
};
_0x231b92["prototype"]["customDraw"] = function (_0x11b732) {
  _0x11b732 = this["isEdibleOutlined"]() ? "_e" : "";
  if ((_0x11b732 = _0x16cb24("img/walnut/walnut" + _0x11b732 + ".png"))) {
    _0x5cf09b["save"]();
    var _0x52f65f = this["rad"];
    _0x5cf09b["rotate"](this["rPer"] * Math["PI"] * 0x2);
    _0x5cf09b["drawImage"](
      _0x11b732,
      -_0x52f65f,
      -_0x52f65f,
      0x2 * _0x52f65f,
      0x2 * _0x52f65f,
    );
    _0x5cf09b["restore"]();
  }
};
function _0x231b92() {
  _0x231b92["superClass"]["call"](this, o_Walnut);
  this["doesDrawEffectScale"] = !0x0;
}
window["Walnut"] = _0x231b92;
_0x30ffd8["setCustomClassForGameObjType"](_0x231b92, o_walnut);
_0x589c0f = _0x297890;
_0x3bc62a["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x3bc62a["prototype"]["constructor"] = _0x3bc62a;
_0x3bc62a["superClass"] = _0x589c0f;
_0x3bc62a["prototype"]["updateZ"] = function () {
  this["z"] = -0x9e;
};
_0x3bc62a["prototype"]["customDraw"] = function (_0x26f2e7) {
  _0x5cf09b["save"]();
  _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
  _0x26f2e7 =
    1.5 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 0x6) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["fillStyle"] = "#b0a13b";
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
  _0x5cf09b["fill"]();
  _0x525408 ||
    ((_0x5cf09b["fillStyle"] = "#bdae47"),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - 0x4 + _0x26f2e7),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.45 * this["rad"],
      0.45 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x26f2e7),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.5 * this["rad"],
      0.5 * this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.4 * this["rad"] + _0x26f2e7),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.55 * -this["rad"] * 0.707,
      0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x26f2e7),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.75 * -this["rad"],
      0.35 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.3 * this["rad"] + _0x26f2e7),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    0x32 < this["rad"] &&
      (_0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] + 0xa * this["rPer"],
        0x32 * this["rPer"],
        0x8,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] - 0x14 * this["rPer"],
        0x32 * this["rPer"],
        0xa,
        0xa,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"]()));
  _0x5cf09b["restore"]();
};
function _0x3bc62a() {
  _0x3bc62a["superClass"]["call"](this, o_quickSand);
  this["animateRadOnSpawn"] = !0x1;
}
window["Quicksand"] = _0x3bc62a;
_0x30ffd8["setCustomClassForGameObjType"](_0x3bc62a, o_quickSand);
_0x589c0f = _0x297890;
_0x5cd195["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x5cd195["prototype"]["constructor"] = _0x5cd195;
_0x5cd195["superClass"] = _0x589c0f;
_0x5cd195["prototype"]["updateZ"] = function () {
  this["z"] = -0x9e;
};
_0x5cd195["prototype"]["customDraw"] = function (_0x55437d) {
  _0x5cf09b["save"]();
  _0x525408 || _0x5cf09b["rotate"](0x2 * this["rPer"] * Math["PI"]);
  _0x55437d =
    1.5 *
    Math["sin"](
      ((0x2 * Math["PI"]) / 0x6) * ((_0x2d5a16 - this["spawnTime"]) / 0x3e8),
    );
  _0x5cf09b["fillStyle"] = this["isOasisWater"] ? "#3881C4" : "#AE9F43";
  _0x5cf09b["beginPath"]();
  _0x5cf09b["arc"](0x0, 0x0, this["rad"], 0x0, 0x2 * Math["PI"]);
  _0x5cf09b["fill"]();
  _0x525408 ||
    ((_0x5cf09b["fillStyle"] = this["isOasisWater"] ? "#3881C4" : "#bdae47"),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0x0,
      0x0,
      Math["max"](0x0, this["rad"] - 0x4 + _0x55437d),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.45 * this["rad"],
      0.45 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x55437d),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.5 * this["rad"],
      0.5 * this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.4 * this["rad"] + _0x55437d),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.55 * -this["rad"] * 0.707,
      0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
      Math["max"](0x0, 0.5 * this["rad"] + _0x55437d),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    _0x5cf09b["beginPath"](),
    _0x5cf09b["arc"](
      0.75 * -this["rad"],
      0.35 * -this["rad"] + 0xf * this["rPer"],
      Math["max"](0x0, 0.3 * this["rad"] + _0x55437d),
      0x0,
      0x2 * Math["PI"],
    ),
    _0x5cf09b["fill"](),
    0x32 < this["rad"] &&
      (_0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] + 0xa * this["rPer"],
        0x32 * this["rPer"],
        0x8,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] - 0x14 * this["rPer"],
        0x32 * this["rPer"],
        0xa,
        0xa,
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"]()));
  _0x5cf09b["restore"]();
};
_0x5cd195["prototype"]["afterCustomDraw"] = function () {};
function _0x5cd195() {
  _0x5cd195["superClass"]["call"](this, o_oasis);
  this["animateRadOnSpawn"] = !0x1;
}
_0x5cd195["prototype"]["readCustomData_onNewlyVisible"] = function (_0x5aa415) {
  _0x5cd195["superClass"]["prototype"]["readCustomData_onNewlyVisible"]["call"](
    this,
    _0x5aa415,
  );
  this["readInfo"](_0x5aa415);
};
_0x5cd195["prototype"]["readCustomData_onUpdate"] = function (_0x19d15f) {
  _0x5cd195["superClass"]["prototype"]["readCustomData_onUpdate"]["call"](
    this,
    _0x19d15f,
  );
  this["readInfo"](_0x19d15f);
};
_0x5cd195["prototype"]["circles"] = [];
_0x5cd195["prototype"]["isOasisWater"] = !0x1;
_0x5cd195["prototype"]["readInfo"] = function (_0x163102) {
  this["isOasisWater"] = 0x1 == _0x163102["readUInt8"]();
};
window["Oasis"] = _0x5cd195;
_0x30ffd8["setCustomClassForGameObjType"](_0x5cd195, o_oasis);
_0x589c0f = _0x26202f;
_0x30281c["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x30281c["prototype"]["constructor"] = _0x30281c;
_0x30281c["superClass"] = _0x589c0f;
_0x30281c["prototype"]["getSubSpecies"] = function () {
  var _0x45ce2d = "";
  if (0x1 == this["animalSpecies"] || 0x2 == this["animalSpecies"])
    _0x45ce2d = "/" + this["animalSubSpecies"];
  return _0x45ce2d;
};
_0x30281c["prototype"]["getAbilityInfo"] = function (_0x3f52e2) {
  _0x3f52e2 = {};
  _0x3f52e2["abilName"] =
    "Loud\x20" + (0x2 == this["animalSpecies"] ? "Meow" : "Noise");
  0x1 == this["animalSpecies"] && (_0x3f52e2["abilName"] += "\n& Camouflage");
  var _0x42c0b9 = this["getSubSpecies"]();
  _0x3f52e2["abilImg"] =
    "skins/land/lion/" + this["animalSpecies"] + _0x42c0b9 + "/lion_roar.png";
  return _0x3f52e2;
};
_0x30281c["prototype"]["animalInfo"] = function () {
  var _0x5ce03d = {};
  switch (this["animalSpecies"]) {
    case 0x0:
      _0x5ce03d["aniName"] = "Lion";
      break;
    case 0x1:
      _0x5ce03d["aniName"] = "Lioness";
      break;
    case 0x2:
      _0x5ce03d["aniName"] = "Lion Cub";
      break;
    case 0x3:
      _0x5ce03d["aniName"] = "Black-Maned\x0aLion";
      break;
    case 0x4:
      _0x5ce03d["aniName"] = "White Lion";
      break;
    case 0x5:
      _0x5ce03d["aniName"] = "Black Lion";
  }
  _0x5ce03d["aniDesc"] = "";
  _0x5ce03d["upgradeText"] =
    0x1 == this["animalSpecies"]
      ? "UPGRADED to " +
        _0x5ce03d["aniName"] +
        "!\n Lioness are fast and can launch an ambush attack. (Stop moving to camouflage)!"
      : 0x2 == this["animalSpecies"]
        ? "UPGRADED\x20to\x20" +
          _0x5ce03d["aniName"] +
          "!\n Press W to release a mighty MEOW!"
        : "UPGRADED\x20to\x20" +
          _0x5ce03d["aniName"] +
          "!\x0a\x20Press\x20W\x20to\x20release\x20a\x20mighty\x20ROAR\x20(Rawr!)!";
  _0x5ce03d["aniCol"] = "#FF9000";
  var _0x41c14f = this["getSubSpecies"]();
  _0x5ce03d["skinName"] =
    "land/lion/" + this["animalSpecies"] + _0x41c14f + "/lion";
  return _0x5ce03d;
};
_0x30281c["prototype"]["getSkinName"] = function () {
  var _0x29baad = this["getSubSpecies"]();
  return (
    "land/lion/" +
    this["animalSpecies"] +
    _0x29baad +
    "/lion" +
    (0x0 == this["specType"] ? "" : this["specType"])
  );
};
_0x30281c["prototype"]["setStealth"] = function () {
  _0x30281c["superClass"]["prototype"]["setStealth"]["call"](this);
  this["flag_stealth"] &&
    0x1 == this["animalSpecies"] &&
    (this["idealOp"] = joystickDirArrowAngle == this["id"] ? 0.1 : 0x0);
};
_0x30281c["prototype"]["biteStart"] = 0x0;
_0x30281c["prototype"]["flapAmount"] = 0x3;
_0x30281c["prototype"]["flapDur"] = 1.5;
_0x30281c["prototype"]["roarStartT"] = -0x1f4;
var _0xc88776 = 0x1,
  _0x521a69 = 0x1;
_0x30281c["prototype"]["drawSkinCustomization"] = function () {
  this["setSkinScale"]();
  if (
    0x1 == this["animalSpecies"] &&
    !this["flag_underWater"] &&
    !this["flag_stealth"]
  ) {
    var _0x149484 = this["getSubSpecies"](),
      _0x149484 =
        "skins/land/lion/" + this["animalSpecies"] + _0x149484 + "/bones.png",
      _0x36ec87 = _0x16cb24(_0x149484);
    if (_0x36ec87) {
      var _0x149484 = this["skinScale"],
        _0x1549ea = this["skinRad"];
      _0x5cf09b["drawImage"](
        _0x36ec87,
        -_0x1549ea * _0x149484,
        -_0x1549ea * _0x149484,
        0x2 * _0x1549ea * _0x149484,
        0x2 * _0x1549ea * _0x149484,
      );
    }
  }
  if (this["flag_usingAbility"]) {
    if (
      (0x0 == this["biteStart"] &&
        (this["biteStart"] = _0x2d5a16 + this["roarStartT"]),
      0x0 != this["specType"] &&
        void 0x0 != this["specType"] &&
        ((_0x149484 = this["getSubSpecies"]()),
        (_0x149484 =
          "skins/land/lion/" +
          this["animalSpecies"] +
          _0x149484 +
          "/lion_head1.png"),
        (_0x36ec87 = _0x16cb24(_0x149484)),
        (_0x1549ea = (_0x2d5a16 - this["biteStart"]) / 0x3e8),
        (_0x149484 = 1.07 * this["skinScale"]),
        _0x36ec87))
    ) {
      var _0x6e1703;
      _0x6e1703 =
        this["flapAmount"] - (0x2 == this["animalSpecies"] ? 0.5 : 0x0);
      _0x6e1703 = _0x525408
        ? this["flapAmount"]
        : _0x1e0ff5(_0x1549ea, this["flapDur"], _0x6e1703, 0x2);
      _0x5cf09b["save"]();
      _0x1549ea = this["rad"];
      _0x5cf09b["drawImage"](
        _0x36ec87,
        -_0x1549ea * _0x149484,
        (-_0x1549ea + 0.1 * _0x1549ea) * _0x149484 - _0x6e1703,
        0x2 * _0x1549ea * _0x149484,
        0x2 * _0x1549ea * _0x149484,
      );
      _0x5cf09b["restore"]();
    }
  } else this["biteStart"] = 0x0;
};
function _0x30281c() {
  _0x30281c["superClass"]["call"](this, cNum_rightClick);
}
window["Lion"] = _0x30281c;
_0x30ffd8["setCustomClassForGameObjType"](_0x30281c, cNum_rightClick, a_lion);
_0x589c0f = _0x26202f;
_0x15e9ea["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x15e9ea["prototype"]["constructor"] = _0x15e9ea;
_0x15e9ea["superClass"] = _0x589c0f;
_0x15e9ea["prototype"]["animalInfo"] = function () {
  var _0x30eaf2 = {};
  0x0 == this["animalSpecies"]
    ? (_0x30eaf2["aniName"] = "Rhino")
    : 0x1 == this["animalSpecies"] && (_0x30eaf2["aniName"] = "White Rhino");
  _0x30eaf2["skinName"] = "land/rhino/" + this["animalSpecies"] + "/rhino";
  _0x30eaf2["aniDesc"] = "";
  _0x30eaf2["upgradeText"] =
    "UPGRADED\x20to\x20" +
    _0x30eaf2["aniName"] +
    "!\n Press W to CHARGE with your mighty horn!";
  _0x30eaf2["aniCol"] = "#94a3a9";
  return _0x30eaf2;
};
_0x15e9ea["prototype"]["getAbilityInfo"] = function (_0x507167) {
  _0x507167 = {
    abilName: "Charge!",
  };
  _0x507167["abilImg"] =
    "skins/land/rhino/" + this["animalSpecies"] + "/rhino_charge.png";
  return _0x507167;
};
_0x15e9ea["prototype"]["getSkinName"] = function () {
  var _0x41c455 = "land/rhino/" + this["animalSpecies"] + "/rhino";
  return (_0x41c455 += 0x0 == this["specType"] ? "" : 0x1);
};
headF = 0.1;
_0x15e9ea["prototype"]["drawOnTopOfSkinImg"] = function () {
  _0x3357cb &&
    _0x15e9ea["superClass"]["prototype"]["drawOnTopOfSkinImg"]["call"](this);
};
_0x15e9ea["prototype"]["drawSkinCustomization"] = function () {
  if (_0x3357cb)
    _0x15e9ea["superClass"]["prototype"]["drawSkinCustomization"]["call"](this);
  else if (this["flag_usingAbility"]) {
    var _0x1a1436 = _0x16cb24(
        "skins/land/rhino/" + this["animalSpecies"] + "/rhino_head1.png",
      ),
      _0x1fbd3b = 0.98 * this["skinScale"],
      _0x470ca0;
    _0x1a1436 &&
      ((frame = 0x0),
      _0x5cf09b["save"](),
      (_0x470ca0 = this["rad"]),
      _0x5cf09b["drawImage"](
        _0x1a1436,
        -_0x470ca0 * _0x1fbd3b,
        (-_0x470ca0 + _0x470ca0 * headF) * _0x1fbd3b + frame,
        0x2 * _0x470ca0 * _0x1fbd3b,
        0x2 * _0x470ca0 * _0x1fbd3b,
      ),
      _0x5cf09b["restore"]());
  }
};
function _0x15e9ea() {
  _0x15e9ea["superClass"]["call"](this, cNum_rightClick);
}
window["Rhino"] = _0x15e9ea;
_0x30ffd8["setCustomClassForGameObjType"](_0x15e9ea, cNum_rightClick, a_rhino);
_0x589c0f = _0x297890;
_0x534e25["prototype"] = Object["create"](_0x589c0f["prototype"]);
_0x534e25["prototype"]["constructor"] = _0x534e25;
_0x534e25["superClass"] = _0x589c0f;
_0x534e25["prototype"]["updateZ"] = function () {
  this["z"] = 0x3e8;
};
_0x534e25["prototype"]["customDraw"] = function (_0x1af40f) {
  if (_0x525408) {
    console["log"]("tree found");
    this["drawOutlinedCircle"](
      "",
      this["curBiome"] == _0x1beb27 ? "#9b702b" : "#1AAE31",
    );
    _0x5cf09b["save"]();
    _0x1af40f = (_0x2d5a16 - this["spawnTime"]) / 0x3e8;
    _0x1af40f = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x2) * _0x1af40f);
    _0x5cf09b["fillStyle"] = col_gameBg;
    var _0x371d4c = 0.75 * this["rad"];
    _0x5cf09b["globalAlpha"] *= 0.8;
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.5 * -_0x371d4c,
      0.5 * -_0x371d4c + 0xa * this["rPer"],
      Math["max"](0x0, 0.65 * _0x371d4c + _0x1af40f),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.5 * _0x371d4c,
      0.5 * -_0x371d4c - 0xa * this["rPer"],
      Math["max"](0x0, 0.73 * _0x371d4c - _0x1af40f),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.6 * _0x371d4c,
      0.4 * _0x371d4c,
      Math["max"](0x0, 0.78 * _0x371d4c + _0x1af40f),
      0x0,
      0x2 * Math["PI"],
    );
    _0x5cf09b["fill"]();
    _0x5cf09b["beginPath"]();
    _0x5cf09b["arc"](
      0.5 * -_0x371d4c,
      0.5 * _0x371d4c,
      Math["max"](0x0, 0.6 * _0x371d4c + this["rPer"] - _0x1af40f),
      0x0,
      0x2 * Math["PI"],
    );
  } else
    (_0x5cf09b["save"](),
      (_0x1af40f = (_0x2d5a16 - this["spawnTime"]) / 0x3e8),
      (_0x1af40f = 1.5 * Math["sin"](((0x2 * Math["PI"]) / 0x6) * _0x1af40f)),
      (_0x5cf09b["fillStyle"] =
        this["curBiome"] == _0x1beb27 ? "#72501a" : "#96671c"),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](0x0, 0x0, 0.3 * this["rad"], 0x0, 0x2 * Math["PI"]),
      _0x5cf09b["fill"](),
      (_0x5cf09b["globalAlpha"] = 0.8),
      (_0x5cf09b["fillStyle"] = "#1fc138"),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0x0,
        0x0,
        Math["max"](0x0, this["rad"] - 0x4 + _0x1af40f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0.45 * this["rad"],
        0.45 * -this["rad"] + 0xf * this["rPer"],
        Math["max"](0x0, 0.5 * this["rad"] + _0x1af40f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0.5 * this["rad"],
        0.5 * this["rad"] + 0xf * this["rPer"],
        Math["max"](0x0, 0.4 * this["rad"] + _0x1af40f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0.55 * -this["rad"] * 0.707,
        0.55 * +this["rad"] * 0.707 + 0xf * this["rPer"],
        Math["max"](0x0, 0.5 * this["rad"] + _0x1af40f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        0.75 * -this["rad"],
        0.35 * -this["rad"] + 0xf * this["rPer"],
        Math["max"](0x0, 0.3 * this["rad"] + _0x1af40f),
        0x0,
        0x2 * Math["PI"],
      ),
      _0x5cf09b["fill"](),
      _0x5cf09b["beginPath"](),
      _0x5cf09b["arc"](
        this["rad"] - 0x14 * this["rPer"],
        0x32 * this["rPer"],
        0xa,
        0xa,
        0x0,
        0x2 * Math["PI"],
      ));
  _0x5cf09b["fill"]();
  _0x5cf09b["restore"]();
};
function _0x534e25() {
  _0x534e25["superClass"]["call"](this, o_tree);
}
window["Tree"] = _0x534e25;
_0x30ffd8["setCustomClassForGameObjType"](_0x534e25, o_tree);
var _0x3bc8fe = 0x0;
function _0x5f51b8(_0x594828) {
  var _0x358e1e = _0x53ccfe("audio/click.mp3");
  if (_0x358e1e)
    try {
      _0x358e1e["play"]();
    } catch (_0x4acf2b) {}
  newMsg = new _0x41d505(0x2);
  newMsg["writeUInt8"](0x18);
  newMsg["writeUInt8"](_0x402dcc["indexOf"](_0x594828));
  _0x258aef(newMsg);
  _0x39f9db && (_0x2b0ea8 = !0x1);
  _0x39f9db = _0x55a118 = !0x1;
}
function _0x599392(_0x5cf0e7) {
  this["data"] = _0x5cf0e7;
  this["offset"] = 0x0;
  this["readUInt8"] = function () {
    var _0x5cf0e7 = this["data"]["getUint8"](this["offset"]);
    this["offset"] += 0x1;
    return _0x5cf0e7;
  };
  this["readUInt16"] = function () {
    try {
      var _0x5cf0e7 = this["data"]["getUint16"](this["offset"], !0x1);
      this["offset"] += 0x2;
      return _0x5cf0e7;
    } catch (_0x5132db) {
      return 0x0;
    }
  };
  this["readInt16"] = function () {
    try {
      var _0x5cf0e7 = this["data"]["getInt16"](this["offset"], !0x1);
      this["offset"] += 0x2;
      return _0x5cf0e7;
    } catch (_0x3c5e47) {
      return 0x0;
    }
  };
  this["readUInt32"] = function () {
    var _0x5cf0e7 = this["data"]["getUint32"](this["offset"], !0x1);
    this["offset"] += 0x4;
    return _0x5cf0e7;
  };
  this["readString"] = function () {
    for (
      var _0x5cf0e7 = this["readUInt16"](),
        _0xbe61c2 = "",
        _0x1327d9,
        _0x408d82 = 0x0;
      _0x408d82 < _0x5cf0e7;
      _0x408d82++
    )
      ((_0x1327d9 = this["readUInt8"]()),
        _0x408d82 != _0x5cf0e7 - 0x1 &&
          (_0xbe61c2 += String["fromCharCode"](_0x1327d9)));
    return _0x1bb568(_0xbe61c2);
  };
  this["readMsgReaderBitsGroup"] = function () {};
  this["readBitGroup"] = function () {
    return new _0x37eff3(this);
  };
}
function _0x41d505(_0x443b67) {
  this["len"] = 0x0;
  this["dataView"] = new DataView(new ArrayBuffer(_0x443b67));
  this["writeUInt8"] = function (_0x43d02c) {
    this["dataView"]["setUint8"](this["len"], _0x43d02c);
    this["len"] += 0x1;
  };
  this["writeUInt16"] = function (_0x542f8a) {
    this["dataView"]["setUint16"](this["len"], _0x542f8a, !0x1);
    this["len"] += 0x2;
  };
  this["writeInt16"] = function (_0x20bc37) {
    this["dataView"]["setInt16"](this["len"], _0x20bc37, !0x1);
    this["len"] += 0x2;
  };
  this["writeUInt32"] = function (_0x489c93) {
    this["dataView"]["setUint32"](this["len"], _0x489c93, !0x1);
    this["len"] += 0x4;
  };
  this["writeString"] = function (_0x588d4e) {
    _0x588d4e = _0x56c2e7(_0x588d4e);
    len = _0x588d4e["length"];
    this["writeUInt16"](_0x588d4e["length"]);
    for (var _0x2371d0 = 0x0; _0x2371d0 < len; _0x2371d0++)
      this["writeUInt8"](_0x588d4e["charCodeAt"](_0x2371d0));
  };
}
function _0x37eff3(_0x8f1a69) {
  this["bytesArray"] = new Uint8Array(0x14);
  this["bytesLen"] = 0x0;
  this["rBitIndex"] = 0x1;
  this["rByteIndex"] = 0x0;
  this["getBool"] = function () {
    var _0x8f1a69 =
      0x0 <
      _0x54dc03(this["bytesArray"][this["rByteIndex"]], this["rBitIndex"]);
    this["rBitIndex"] += 0x1;
    0x7 < this["rBitIndex"] &&
      ((this["rBitIndex"] = 0x1), (this["rByteIndex"] += 0x1));
    return _0x8f1a69;
  };
  this["getInt0to3"] = function () {
    return this["getIntWithXBits"](0x2);
  };
  this["getIntWithXBits"] = function (_0x30e836) {
    for (
      var _0x2a4cec = 0x0, _0x553d5e = 0x0;
      _0x553d5e < _0x30e836;
      _0x553d5e++
    )
      var _0x1a1845 = this["getBool"](),
        _0x2a4cec = _0x4c92b9(_0x2a4cec, _0x553d5e, _0x1a1845);
    return _0x2a4cec;
  };
  this["byteToStr"] = function (_0xa74b91) {
    for (var _0x5100d0 = "", _0x5d1c1e = 0x0; 0x8 > _0x5d1c1e; _0x5d1c1e++)
      _0x5100d0 += 0x0 < _0x54dc03(_0xa74b91, _0x5d1c1e) ? "1" : "0";
    return _0x5100d0;
  };
  var _0x52abdb = !0x0;
  do
    ((_0x52abdb = _0x8f1a69["readUInt8"]()),
      (this["bytesArray"][this["bytesLen"]++] = _0x52abdb),
      (_0x52abdb = 0x0 < _0x54dc03(_0x52abdb, 0x0)));
  while (_0x52abdb);
}
_0x53ccfe("audio/click.mp3");
_0x52f588();
_0x1b31fb();
function _0x3c5a80(_0xed5c1f) {
  _0xed5c1f = new _0x599392(_0xed5c1f);
  switch (_0xed5c1f["readUInt8"]()) {
    case MsgFirstConnect:
      _0x5b6c49 = _0xed5c1f["readUInt8"]();
      _0x32a5a6 = _0xed5c1f["readUInt8"]();
      nPlayers = _0xed5c1f["readUInt16"]();
      _0x1a6044["setText"](_0x5cf4cf(nPlayers) + " Players");
      serverVer = _0xed5c1f["readUInt16"]();
      _0x1e8282 &&
        ((_0x3c7268 = null), (_0x3bc8fe = _0xed5c1f["readUInt16"]() / 0xa));
      serverVer > _0x1093a9
        ? setTimeout(function () {
            _0x5a4c2f || (window["onbeforeunload"] = null);
            console["log"](
              "Old\x20client\x20(ver\x20" + _0x1093a9 + "/" + serverVer + ")",
            );
            alert(
              "mope.io has been updated! You need to refresh to get the latest version of the game! (If this keeps appearing, hold SHIFT when pressing refresh!)",
            );
            window["location"]["reload"](!0x0);
          }, 0x5dc)
        : (serverVer < _0x1093a9 &&
            console["log"]("Old\x20server\x20version\x20detected!"),
          _0x205568());
      break;
    case MsgNewGameRoom:
      console["log"]("Joined\x20new\x20game\x20room!");
      var _0x1c7211 = 0x1 == _0xed5c1f["readUInt8"]();
      _0x8723f2 = !_0x1c7211;
      _0x519229 = _0x1c7211;
      _0x20d9a4 = _0xed5c1f["readUInt16"]();
      _0x1513cb = _0xed5c1f["readUInt16"]();
      _0x5b6c49 = _0xed5c1f["readUInt8"]();
      _0x3faffa = _0x42a325 = _0x2ce30f = _0xed5c1f["readUInt16"]() / 0x4;
      _0x5f34db = _0x1d1e5b = _0x3a13ca = _0xed5c1f["readUInt16"]() / 0x4;
      camzoom_n = _0xed5c1f["readUInt16"]() / 0x3e8;
      _0x4e0107 = 1.2 * camzoom_n;
      _0x2110b1(_0xed5c1f);
      _0x1b31fb();
      _0x2370be();
      break;
    case MsgPlayerAliveInGame:
      console["log"]("You spawned alive ingame!");
      _0x8723f2 = !0x0;
      _0x2cf446(gameMusicURL);
      _0x5a4c2f ||
        (window["onbeforeunload"] = function (_0x54d170) {
          return "You\x27re\x20alive\x20in\x20a\x20game,\x20close\x20mope.io?";
        });
      break;
    case 0x66:
      var _0xa0e27a = _0xed5c1f["readUInt8"](),
        _0x1c7211 = _0xed5c1f["readUInt8"]();
      _0xed5c1f = document["getElementById"]("serverResponse");
      _0xed5c1f["style"]["display"] = "block";
      _0xed5c1f["style"]["opacity"] = 0x1;
      _0xed5c1f["textContent"] = "Error: Server is full!";
      _0x5e9ebc(!0x0);
      document["getElementById"]("onconnectDiv")["style"]["visibility"] =
        "visible";
      break;
    case MsgRequestJoinAGame:
      _0xa0e27a = _0xed5c1f["readUInt8"]();
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      0x2 == _0xa0e27a &&
        joinRequest_before_BR_started &&
        _0x8723f2 &&
        (_0xa0e27a = 0x1);
      if (0x1 == _0xa0e27a) {
        console["log"]("Request\x20to\x20join\x20game\x20successful!");
        _0x1c7211 || (_0x5e9ebc(!0x1), clearTimeout(_0x504aa2));
        lastAdShowT += 0x1;
        _0x334edd += 0x1;
        if (window["localStorage"])
          try {
            window["localStorage"]["setItem"]("gamesSinceAd", _0x334edd);
          } catch (_0x38259c) {}
        _0xed5c1f = document["getElementById"]("serverResponse");
        _0xed5c1f["style"]["display"] = "none";
        _0xed5c1f["style"]["opacity"] = 0x0;
        _0xed5c1f["textContent"] = "";
      } else
        ((_0xed5c1f = document["getElementById"]("serverResponse")),
          0x0 == _0xa0e27a
            ? ((_0xed5c1f["style"]["display"] = "block"),
              (_0xed5c1f["style"]["opacity"] = 0x1),
              (_0xed5c1f["textContent"] = "Error: Server is full!"))
            : 0x5 == _0xa0e27a &&
              ((_0xed5c1f["style"]["display"] = "block"),
              (_0xed5c1f["style"]["opacity"] = 0x1),
              (_0xed5c1f["textContent"] =
                "You\x20can\x27t\x20join\x20Experimental!")));
      break;
    case MsgGameSelectAnimal:
      console["log"]("Animal\x20choice\x20appeared!");
      _0xa0e27a = _0xed5c1f["readUInt8"]();
      0x5 == _0xa0e27a && (_0x55a118 = !0x1);
      (0x0 != _0xa0e27a && 0x1 != _0xa0e27a) || _0x521d5(_0xed5c1f, _0xa0e27a);
      _0x2db402 = +new Date();
      break;
    case MsgGameScoreUpdate:
      _0xa0e27a = _0xed5c1f["readUInt16"]();
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      lbData = [];
      for (i = 0x0; i < _0x1c7211; ++i) {
        var _0x58d585 = {
          rank: _0xed5c1f["readUInt16"](),
          name: _0xed5c1f["readString"](),
          score: _0xed5c1f["readUInt32"](),
        };
        lbData["push"](_0x58d585);
      }
      _0xcb14b && _0x514e28(lbData, 0x0, _0xa0e27a);
      break;
    case MsgServerStatsUpdate:
      nPlayers = _0xed5c1f["readUInt16"]();
      _0x22f590 = _0xed5c1f["readUInt16"]();
      _0x348f74 = _0xed5c1f["readUInt16"]();
      null != _0x266c3f
        ? _0x266c3f["setServerPlayerCount"]()
        : _0x1a6044["setText"](_0x5cf4cf(nPlayers) + "\x20players\x20online");
      break;
    case MsgYourAnimalChanged:
      var _0xa0e27a = _0xed5c1f["readUInt8"](),
        _0x4ed923 = _0xed5c1f["readUInt8"](),
        _0x1c7211 = _0xed5c1f["readUInt8"](),
        _0x58d585 = 0x0 == _0x1c7211;
      _0x5a85c4 = null;
      joystickDirArrowAngle = _0xed5c1f["readUInt32"]();
      _0x4c662f = _0xed5c1f["readUInt32"]();
      var _0x5c352f = _0x30ffd8["createGameObjOfOType"](
        cNum_rightClick,
        _0xa0e27a,
      );
      _0x5c352f["animalType"] = _0xa0e27a;
      _0x5c352f["animalSpecies"] = _0x4ed923;
      _0x4ed923 = _0x5c352f["animalInfo"]();
      0x2 != _0x1c7211 &&
        ((screenText = _0x58d585
          ? "You downgraded to " +
            _0x4ed923["aniName"] +
            "! \nDont lose too much xp!"
          : _0x4ed923["upgradeText"]),
        (screenTextCol = "white"),
        (_0x2db402 = +new Date() + 0x2328));
      _0x2b0ea8 ||
        ((_0x2b0ea8 = !0x0),
        (_0x5d65cd = Array["apply"](null, Array(0x32))["map"](
          Number["prototype"]["valueOf"],
          0x0,
        )),
        (_0x2b885d = Array["apply"](null, Array(0x32))["map"](
          Number["prototype"]["valueOf"],
          0x0,
        )),
        (_0x1eed9e = Array["apply"](null, Array(0x32))["map"](
          Number["prototype"]["valueOf"],
          0x0,
        )),
        (_0x1915ad = Array["apply"](null, Array(0x32))["map"](
          Number["prototype"]["valueOf"],
          0x0,
        )));
      _0x5d65cd = Array["apply"](null, Array(0x32))["map"](
        Number["prototype"]["valueOf"],
        0x0,
      );
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      for (_0x58d585 = 0x0; _0x58d585 < _0x1c7211; _0x58d585++)
        _0x5d65cd[_0xed5c1f["readUInt8"]() - 0x1] = 0x1;
      _0x2b885d = Array["apply"](null, Array(0x32))["map"](
        Number["prototype"]["valueOf"],
        0x0,
      );
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      for (_0x58d585 = 0x0; _0x58d585 < _0x1c7211; _0x58d585++)
        ((_0x4ed923 = _0xed5c1f["readUInt8"]()),
          (_0x2b885d[_0x4ed923 - 0x1] = 0x1));
      _0x1eed9e = Array["apply"](null, Array(0x32))["map"](
        Number["prototype"]["valueOf"],
        0x0,
      );
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      for (_0x58d585 = 0x0; _0x58d585 < _0x1c7211; _0x58d585++)
        _0x1eed9e[_0xed5c1f["readUInt8"]() - 0x1] = 0x1;
      _0x1915ad = Array["apply"](null, Array(0x32))["map"](
        Number["prototype"]["valueOf"],
        0x0,
      );
      _0x1c7211 = _0xed5c1f["readUInt8"]();
      for (_0x58d585 = 0x0; _0x58d585 < _0x1c7211; _0x58d585++)
        _0x1915ad[_0xed5c1f["readUInt8"]() - 0x1] = 0x1;
      _0x379f20 =
        _0xa0e27a == a_mouse ||
        _0xa0e27a == a_shrimp ||
        _0xa0e27a == a_kangarooRat ||
        _0xa0e27a == a_chipmunk;
      _0x5437fb = +new Date() + 0x2328;
      _0x2f9651 = 0x0;
      null != _0x266c3f && _0x266c3f["setPlayer"]();
      break;
    case MsgYouDied:
      var _0xa0e27a = _0xed5c1f["readUInt8"](),
        _0x55262e = _0xed5c1f["readUInt32"]();
      console["log"]("You died in-game! Respawn xp " + _0x4220a9(_0x55262e));
      null != _0x266c3f && _0x266c3f["interfaceReset"]();
      _0x1427a2 = null;
      _0x8723f2 = !0x1;
      _0x519229 = !0x0;
      _0x23de42 = !0x1;
      _0x298f00 = 0x0;
      _0x55a118 = !0x1;
      resetAfk();
      screenText =
        0x1 == _0xa0e27a
          ? "Oh\x20no,\x20You\x20were\x20eaten!\x20\x0a\x20Watch\x20out\x20for\x20red-circled\x20players!"
          : 0x2 == _0xa0e27a
            ? "Oh no, You died from a tail-bite!\n Watch your tail!"
            : 0x4 == _0xa0e27a
              ? "You\x20died\x20of\x20thirst\x20:(\x20Don\x27t\x20let\x20your\x20water\x20run\x20out!"
              : 0x1b == _0xa0e27a
                ? "You died of air suffocation :( Don't let your air run out!"
                : 0x1c == _0xa0e27a
                  ? "You\x20died\x20of\x20lava\x20suffocation\x20:(\x20Don\x27t\x20let\x20your\x20lava\x20run\x20out!"
                  : 0x1d == _0xa0e27a
                    ? "You died of low energy :( Don't let your energy run out!"
                    : 0xd == _0xa0e27a
                      ? "You died from burning! (Get to water when on fire!)"
                      : "You died! Watch your health!";
      screenTextCol = "#F1C34C";
      _0x2db402 = +new Date() + 0xdac;
      _0x55a118 = !0x1;
      resetAfk();
      _0x5badf9();
      window["setTimeout"](function () {
        _0x213c4c(_0x55262e);
      }, 0x7d0);
      break;
    case MsgWorldUpdate:
      _0xb6bc07(_0xed5c1f);
      break;
    case MsgChat:
      _0xa0e27a = _0xed5c1f["readUInt32"]();
      if ((_0xa0e27a = _0x521331[_0xa0e27a]))
        ((_0xed5c1f = _0xed5c1f["readString"]()),
          _0xa0e27a["gotChat"](_0xed5c1f));
      break;
    case MsgPersonalGameEvent:
      _0xa0e27a = _0xed5c1f["readUInt8"]();
      if (_0x8723f2)
        switch (
          ((screenTextFontSize = 0x19),
          (_0x2db402 = _0x2d5a16 + 0xdac),
          (screenTextCol = "white"),
          _0xa0e27a)
        ) {
          case 0xff:
            screenText = _0xed5c1f["readString"]();
            break;
          case 0x2:
            screenText = "Ouch! Your tail got bitten!";
            break;
          case 0xc:
            screenText = "You've been stung by a jellyfish!";
            break;
          case 0x3:
            screenText = "ZAP! You've been shocked by a STINGRAY!";
            break;
          case 0x8:
            screenText = "You\x27ve\x20been\x20inked!";
            break;
          case 0x5:
            screenText = "Oh no! Escape the kraken's pull!";
            break;
          case 0x6:
            screenText = "Ouch! Pufferfish are pointy!";
            break;
          case 0x7:
            screenText = "That's an octopus in disguise!";
            break;
          case 0x9:
            screenText = "Brrr! You've been frozen!";
            break;
          case 0xa:
            screenText = "Ahh! The wolf's howl scared you!";
            break;
          case 0xb:
            screenText = "Ouch! A VERY LOUD sound hit you!";
            break;
          case 0xd:
            screenText = "Ah! You're on fire!";
            break;
          case 0xe:
            screenText = "BAM! You got kicked by a donkey!";
            break;
          case 0x10:
            screenText = "Ouch! You're getting dragged by a croc!";
            break;
          case 0x11:
            screenText = "A\x20fox\x20DUG\x20you\x20out\x20of\x20the\x20hole!";
            break;
          case 0x12:
            screenText = "A wave has swept you away!";
        }
      break;
    case MsgPlayerAbility:
      _0xa0e27a = 0x0 < _0xed5c1f["readUInt8"]();
      _0xed5c1f = _0xed5c1f["readUInt8"]() / 0xa;
      _0xa0e27a
        ? ((_0x1acbac = 0x3e8 * _0xed5c1f),
          (_0x81d3ce = +new Date() + 0x3e8 * _0xed5c1f),
          (_0x123075 = !0x0))
        : ((_0x517a9a = 0x3e8 * _0xed5c1f),
          (_0xdeb85e = +new Date() + 0x3e8 * _0xed5c1f),
          (_0x45a35 = !0x0));
      break;
    case _0x5494ed:
      console["log"]("disconnected from AFK!");
      _0x5c6721 = !0x0;
      break;
    case Msg_customScreenTextFont:
      _0xa0e27a = _0xed5c1f["readUInt8"]();
      _0xed5c1f = _0xed5c1f["readString"]();
      _0x2db402 = _0x2d5a16 + 0xdac;
      screenTextCol = "white";
      screenText = _0xed5c1f;
      screenTextFontSize = _0xa0e27a;
      break;
    case Msg_customInterface:
      _0x562a9f = _0x2d5a16 + 0x3e8 * _0x4d8c8b;
      _0x5a85c4 = {};
      _0x5a85c4[a_blackDragon] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_landMonster] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_dinoMonster] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_seaMonster] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_iceMonster] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_giantScorpion] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_phoenix] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_dragn] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_trex] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_kraken] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_kingCrab] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_yeti] = _0xed5c1f["readUInt8"]();
      _0x5a85c4[a_pterodactyl] = _0xed5c1f["readUInt8"]();
      _0x5a85c4["anis"] = [];
      _0x5a85c4["anis"]["push"](a_blackDragon);
      _0x5a85c4["anis"]["push"](a_landMonster);
      _0x5a85c4["anis"]["push"](a_dinoMonster);
      _0x5a85c4["anis"]["push"](a_seaMonster);
      _0x5a85c4["anis"]["push"](a_iceMonster);
      _0x5a85c4["anis"]["push"](a_giantScorpion);
      _0x5a85c4["anis"]["push"](a_phoenix);
      _0x5a85c4["anis"]["push"](a_dragn);
      _0x5a85c4["anis"]["push"](a_trex);
      _0x5a85c4["anis"]["push"](a_kraken);
      _0x5a85c4["anis"]["push"](a_kingCrab);
      _0x5a85c4["anis"]["push"](a_yeti);
      _0x5a85c4["anis"]["push"](a_pterodactyl);
      break;
    case Msg_spectateMode:
      0x1 == _0xed5c1f["readUInt8"]()
        ? (console["log"]("spectate mode enabled!"),
          _0x5e9ebc(!0x1),
          (_0x7175e6 = !0x0),
          (_0x2db402 = _0x2d5a16 + 0xdac),
          (screenTextCol = "white"),
          (screenText = "SPECTATE MODE"),
          (screenTextFontSize = 0x32),
          null != _0x266c3f &&
            (null == _0xa81c59 &&
              ((_0xa81c59 = new _0x457911(0x0, 0x0, 0x78, 0x32, "BACK", 0x1e)),
              (_0xa81c59["update"] = function () {
                this["x"] = _0xfb08b / 0x2 - this["w"] / 0x2;
                this["y"] = 0.1 * _0x4b09d5;
              }),
              (_0xa81c59["visible"] = !0x0),
              (_0xa81c59["onClick"] = function () {
                var _0xed5c1f = new _0x41d505(0x1);
                _0xed5c1f["writeUInt8"](0x38);
                _0x258aef(_0xed5c1f);
                _0x5e9ebc(!0x0);
              }),
              _0x266c3f["interfaceButtons"]["push"](_0xa81c59)),
            (document["getElementById"]("spawnXpLabel")["style"]["display"] =
              "none")))
        : (console["log"]("spectate\x20mode\x20turned\x20off"),
          (_0x7175e6 = !0x1),
          _0x5e9ebc(!0x0),
          null != _0xa81c59 &&
            ((_0xed5c1f = _0x266c3f["interfaceButtons"]["indexOf"](_0xa81c59)),
            -0x1 != _0xed5c1f &&
              _0x266c3f["interfaceButtons"]["splice"](_0xed5c1f, 0x1),
            (_0xa81c59 = null)));
  }
}
function _0x521d5(_0x46cfcd, _0x884475) {
  console["log"]("Animal choice appeared!");
  var _0x36f46c = 0x1 == _0x884475,
    _0x3898e7 = _0x46cfcd["readUInt8"](),
    _0x330677 = _0x46cfcd["readUInt8"]();
  _0x55a118 = !0x0;
  _0x2edea0 = 0x0;
  _0x402dcc = [];
  _0x39f9db = _0x36f46c;
  _0x32544d = +new Date();
  _0x535799 = _0x32544d + 0x3e8 * _0x3898e7;
  for (_0x36f46c = 0x0; _0x36f46c < _0x330677; _0x36f46c++) {
    var _0x3898e7 = _0x46cfcd["readUInt8"](),
      _0x1a13c = _0x46cfcd["readUInt8"](),
      _0x11e9b7 = _0x46cfcd["readUInt8"](),
      _0x25eddc = _0x46cfcd["readUInt8"](),
      _0x3898e7 = new _0x5a1a6f(
        0x0,
        0x0,
        0x64,
        0x64,
        _0x3898e7,
        _0x1a13c,
        _0x11e9b7,
        _0x25eddc,
      );
    _0x402dcc["push"](_0x3898e7);
  }
}
function _0x213c4c(_0x104297) {
  if (!_0x8723f2) {
    _0x5a4c2f && _0x58e701();
    _0x5e9ebc(!0x0);
    _0x279dee =
      0x0 < _0x104297
        ? "You'll spawn with +" + _0x4220a9(_0x104297) + "\x20XP!"
        : "";
    _0x5bb5f8 = 0x0;
    var _0x59e545 = document["getElementById"]("spawnXpLabel");
    _0x59e545["style"]["opacity"] = 0x0;
    _0x279dee &&
      setTimeout(function () {
        _0x8723f2 ||
          ((_0x59e545["style"]["display"] = "block"),
          (_0x59e545["style"]["opacity"] = 0x1));
      }, 0x3e8);
    document["getElementById"]("spawnXpLabel")["textContent"] = _0x279dee;
    _0x5a4c2f || (window["onbeforeunload"] = null);
  }
}
function _0x258aef(_0x32da50) {
  _0x33e14a["send"](_0x32da50["dataView"]["buffer"]);
}
function _0x5e3dc3() {
  return null != _0x33e14a && _0x33e14a["readyState"] == _0x33e14a["OPEN"];
}
function _0xb6bc07(_0x47085e) {
  _0x5802ee = _0x2d5a16 = +new Date();
  _0x12c4cd(_0x47085e);
  for (
    var _0x32657b = _0x47085e["readUInt16"](), _0x2ff073 = 0x0;
    _0x2ff073 < _0x32657b;
    _0x2ff073++
  ) {
    var _0x51a02c = _0x30ffd8["newlyVis_createGameObjFromMsg"](_0x47085e),
      _0x3a795a = _0x51a02c["id"],
      _0x2dd206 = _0x521331[_0x3a795a];
    delete _0x521331[_0x3a795a];
    _0x2dd206 = _0x346444["indexOf"](_0x2dd206);
    -0x1 != _0x2dd206 && _0x346444["splice"](_0x2dd206, 0x1);
    _0x521331[_0x3a795a] = _0x51a02c;
    _0x346444["push"](_0x51a02c);
  }
  _0x32657b = _0x47085e["readUInt16"]();
  for (_0x2ff073 = 0x0; _0x2ff073 < _0x32657b; _0x2ff073++)
    ((_0x3a795a = _0x47085e["readUInt32"]()),
      (_0x51a02c = _0x521331[_0x3a795a])
        ? _0x51a02c["worldUpd_readMsgUpdate"](_0x47085e)
        : console["log"](
            "Error: Updated GameObj id " + _0x3a795a + " doesn't exist!",
          ));
  _0x32657b = _0x47085e["readUInt16"]();
  for (_0x2ff073 = 0x0; _0x2ff073 < _0x32657b; _0x2ff073++)
    ((_0x51a02c = _0x47085e["readUInt32"]()),
      (_0x51a02c = _0x521331[_0x51a02c])
        ? _0x51a02c["worldUpd_readMsgRemovedObj"](_0x47085e)
        : console["log"](
            "Error: Removed GameObj id " + _0x3a795a + " doesn't exist!",
          ));
  null != _0x266c3f && _0x266c3f["worldUpdate"](_0x47085e);
}
var _0x171235 = null;
function _0x12c4cd(_0xe26afb) {
  _0x42a325 = _0x3faffa;
  _0x1d1e5b = _0x5f34db;
  _0x2ce30f = _0xe26afb["readUInt16"]() / 0x4;
  _0x3a13ca = _0xe26afb["readUInt16"]() / 0x4;
  camzoom_n = _0xe26afb["readUInt16"]() / 0x3e8;
  _0x166f82 = _0xe26afb["readUInt8"]();
  _0x15b10d = 0x1 == _0xe26afb["readUInt8"]();
  _0xe26afb["readUInt8"]()
    ? ((koaID = _0xe26afb["readUInt32"]()),
      (koaX = _0xe26afb["readUInt16"]() / 0x4),
      (koaY = _0xe26afb["readUInt16"]() / 0x4),
      (_0x171235 = {
        id: koaID,
        x: koaX,
        y: koaY,
        rad: 0x3,
      }))
    : (_0x171235 = null);
  _0x101836 &&
    ((_0x101836 = !0x1),
    (_0x3faffa = _0x2ce30f),
    (_0x5f34db = _0x3a13ca),
    (_0x4e0107 = camzoom_n));
  var _0x259856 = _0xe26afb["readUInt8"](),
    _0x4806e0 = _0x54dc03(_0x259856, 0x0),
    _0x1afa7b = _0x54dc03(_0x259856, 0x1),
    _0x126716 = _0x54dc03(_0x259856, 0x2);
  _0x56681e = _0x54dc03(_0x259856, 0x3);
  _0x30e93b = _0x54dc03(_0x259856, 0x7);
  if (!_0x4806e0) {
    var _0x4806e0 = (_0x45a35 = abil_active = !0x1),
      _0x3b1c77 = ability_none;
    _0x1afa7b &&
      ((_0x4806e0 = _0x54dc03(_0x259856, 0x4)),
      (_0x45a35 = _0x54dc03(_0x259856, 0x5)),
      (abil_active = _0x54dc03(_0x259856, 0x6)),
      (_0x3b1c77 = _0xe26afb["readUInt8"]()));
    _0x259856 = _0x123075 = abil_dive_active = !0x1;
    if (_0x126716) {
      var _0x271504 = _0xe26afb["readUInt8"](),
        _0x259856 = _0x54dc03(_0x271504, 0x0);
      _0x123075 = _0x54dc03(_0x271504, 0x1);
      abil_dive_active = _0x54dc03(_0x271504, 0x2);
    }
    _0x56681e
      ? ((_0x426a49["abil_usable"] = _0x4806e0),
        (_0x426a49["abil_recharging"] = _0x45a35),
        (_0x426a49["abil_possible"] = _0x1afa7b),
        (_0x426a49["abil_active"] = abil_active),
        (_0x426a49["abil_Type"] = _0x3b1c77),
        (_0x4b060d["abil_usable"] = _0x259856),
        (_0x4b060d["abil_recharging"] = _0x123075),
        (_0x4b060d["abil_possible"] = _0x126716),
        (_0x4b060d["abil_active"] = abil_dive_active),
        (_0x4b060d["abil_Type"] = ability_dive),
        _0x123075 &&
          ((_0x4b060d["abil_rechargeTotalT"] = _0x1acbac),
          (_0x4b060d["abil_rechargeEndT"] = _0x81d3ce)),
        _0x45a35 &&
          ((_0x426a49["abil_rechargeTotalT"] = _0x517a9a),
          (_0x426a49["abil_rechargeEndT"] = _0xdeb85e)))
      : ((_0x4b060d["abil_usable"] = _0x4806e0),
        (_0x4b060d["abil_recharging"] = _0x45a35),
        (_0x4b060d["abil_possible"] = _0x1afa7b),
        (_0x4b060d["abil_active"] = abil_active),
        (_0x4b060d["abil_Type"] = _0x3b1c77),
        (_0x426a49["abil_usable"] = _0x259856),
        (_0x426a49["abil_recharging"] = _0x123075),
        (_0x426a49["abil_possible"] = _0x126716),
        (_0x426a49["abil_active"] = abil_dive_active),
        (_0x426a49["abil_Type"] = ability_dive),
        _0x45a35 &&
          ((_0x4b060d["abil_rechargeTotalT"] = _0x517a9a),
          (_0x4b060d["abil_rechargeEndT"] = _0xdeb85e)),
        _0x123075 &&
          ((_0x426a49["abil_rechargeTotalT"] = _0x1acbac),
          (_0x426a49["abil_rechargeEndT"] = _0x81d3ce)));
    _0x1afa7b = _0xe26afb["readBitGroup"]();
    _0x1dbc33 = _0x1afa7b["getBool"]();
    _0x253b0c = _0x1afa7b["getBool"]();
    _0x169ab7 = _0x1afa7b["getBool"]();
    disable1v1Button = _0x1afa7b["getBool"]();
    _0x126716 = _0x1afa7b["getBool"]();
    _0x23de42 = _0x1afa7b["getBool"]();
    _0x169ab7 && null != _0x13f334 && (_0x13f334["isVisible"] = !0x1);
    if (_0x23de42)
      (console["log"]("is in 1v1"),
        (_0x55a118 = !0x1),
        (_0x2c0613 = []),
        (_0x298f00 = _0xe26afb["readUInt32"]()),
        (_0x331e88 = _0x521331[_0x298f00]));
    else if (
      ((_0x298f00 = 0x0),
      (_0x17b398 = _0x126716 ? _0xe26afb["readUInt16"]() / 0xa : 0x0),
      (_0x4cc309 = _0xe26afb["readUInt8"]()),
      (_0x1afa7b = _0xe26afb["readUInt8"]()),
      (_0x2c0613 = []),
      0x0 < _0x1afa7b)
    )
      for (i = 0x0; i < _0x1afa7b; i++) {
        var _0x126716 = _0xe26afb["readUInt8"](),
          _0x4806e0 = _0xe26afb["readString"](),
          _0x3b1c77 = _0xe26afb["readUInt8"](),
          _0x259856 = _0xe26afb["readUInt8"](),
          _0x271504 = _0xe26afb["readUInt8"](),
          _0x2c9230 = _0xe26afb["readUInt8"](),
          _0x1cf696 = _0xe26afb["readUInt16"]() / 0x64;
        _0x2c0613["push"]({
          id: _0x126716,
          requestee: _0x4806e0,
          aniType: _0x3b1c77,
          wins: _0x259856,
          rank: _0x271504,
          kills: _0x2c9230,
          dur: _0x1cf696,
        });
      }
    waterBarPerc_n = _0xe26afb["readUInt8"]();
    joystickDistF_n = _0xe26afb["readUInt8"]();
    _0x1afa7b = _0xe26afb["readUInt32"]();
    _0x21ebdd(_0x1afa7b, xp);
    xp = _0x1afa7b;
    _0x18aad = _0xe26afb["readUInt8"]();
  }
}
function _0x1230e6(_0x441738) {
  var _0xbab48e = [];
  _0xbab48e["rank"] = _0x441738["readUInt16"]();
  _0xbab48e["topRank"] = _0x441738["readUInt16"]();
  _0xbab48e["timeAlive"] = _0x441738["readUInt16"]();
  _0xbab48e["totalKills"] = _0x441738["readUInt16"]();
  _0xbab48e["maxXP"] = _0x441738["readUInt32"]();
  return _0xbab48e;
}
var _0x1427a2 = null,
  _0x591b4d = 0x0;
function _0x43a763(_0x2ec9b2) {
  _0x591b4d = 0.6 * _0x4b09d5;
  null == _0x1427a2 && (_0x1427a2 = document["createElement"]("canvas"));
  var _0xb52bb3 = _0x1427a2["getContext"]("2d");
  _0x1427a2["width"] = 0x1ae;
  _0x1427a2["height"] = 0xd2;
  _0xb52bb3["globalAlpha"] = 0.2;
  _0xb52bb3["fillStyle"] = "#000000";
  _0xb52bb3["fillRect"](0x0, 0x0, _0x1427a2["width"], _0x1427a2["height"]);
  _0xb52bb3["fillStyle"] = "#000000";
  _0xb52bb3["fillRect"](
    0x5,
    0x5,
    _0x1427a2["width"] - 0xa,
    _0x1427a2["height"] - 0xa,
  );
  var _0x4e46d4 = 0x3c;
  _0xb52bb3["globalAlpha"] = 0x1;
  _0xb52bb3["fillStyle"] = "#FFFFFF";
  _0xb52bb3["font"] = "30px\x20Arial";
  var _0x382357 = "YOU DIED!";
  _0xb52bb3["font"] = "30px Arial";
  _0xb52bb3["fillText"](
    _0x382357,
    _0x1427a2["width"] / 0x2 -
      _0xb52bb3["measureText"](_0x382357)["width"] / 0x2,
    _0x4e46d4,
  );
  _0xb52bb3["font"] = "20px Arial";
  _0x4e46d4 += 0x2d;
  _0x382357 = "You were #" + _0x2ec9b2["rank"];
  _0xb52bb3["fillText"](
    _0x382357,
    _0x1427a2["width"] / 0x2 -
      _0xb52bb3["measureText"](_0x382357)["width"] / 0x2,
    _0x4e46d4,
  );
  var _0x4e46d4 = _0x4e46d4 + 0x28,
    _0x382357 = _0x3d79c4(_0x2ec9b2["timeAlive"]),
    _0x162441 = 0x14;
  _0x2a5b19(_0xb52bb3, "Time\x20Alive", _0x382357, _0x162441, _0x4e46d4);
  _0x2a5b19(
    _0xb52bb3,
    "Total Kills",
    _0x2ec9b2["totalKills"],
    _0x162441 + 0xd2,
    _0x4e46d4,
  );
  _0x4e46d4 += 0x28;
  _0x162441 = 0x14;
  _0x2a5b19(_0xb52bb3, "Top rank", _0x2ec9b2["topRank"], _0x162441, _0x4e46d4);
  _0x162441 += 0xd2;
  _0x2a5b19(
    _0xb52bb3,
    "Max\x20XP",
    _0x4220a9(_0x2ec9b2["maxXP"]),
    _0x162441,
    _0x4e46d4,
  );
}
function _0x217d16(
  _0x3246ab,
  _0x3f9dd0,
  _0x219340,
  _0x5d5f77,
  _0x4fbfe0,
  _0xf6a76d,
) {
  if (!_0x525408) {
    _0x5cf09b["save"]();
    var _0x1de64b = _0x219340 - _0x3246ab,
      _0x386329 = _0x5d5f77 - _0x3f9dd0,
      _0x1ca890 = _0xfb08b / 0x2 / _0x4e0107,
      _0x5eea71 = _0x4b09d5 / 0x2 / _0x4e0107;
    _0x3246ab = Math["max"](_0x3246ab, _0x3faffa - _0x1ca890 - _0x4fbfe0 + 0x0);
    _0x3f9dd0 = Math["max"](_0x3f9dd0, _0x5f34db - _0x5eea71 - _0xf6a76d + 0x0);
    _0x219340 = Math["min"](_0x219340, _0x3faffa + _0x1ca890 - _0x4fbfe0 - 0x0);
    _0x5d5f77 = Math["min"](_0x5d5f77, _0x5f34db + _0x5eea71 - _0xf6a76d - 0x0);
    _0x5cf09b["strokeStyle"] = "black";
    _0x5cf09b["globalAlpha"] = 0.055;
    _0x219340 -= _0x3246ab;
    fillH = _0x5d5f77 - _0x3f9dd0;
    for (
      _0x5d5f77 = -0.5 + _0x3246ab + ((_0x1de64b - _0x3246ab) % 0x1e);
      _0x5d5f77 < _0x3246ab + _0x219340;
      _0x5d5f77 += 0x1e
    )
      (_0x5cf09b["beginPath"](),
        _0x5cf09b["moveTo"](_0x5d5f77, _0x3f9dd0),
        _0x5cf09b["lineTo"](_0x5d5f77, _0x3f9dd0 + fillH),
        _0x5cf09b["stroke"]());
    for (
      dy = -0.5 + _0x3f9dd0 + ((_0x386329 - _0x3f9dd0) % 0x1e);
      dy < _0x3f9dd0 + fillH;
      dy += 0x1e
    )
      (_0x5cf09b["beginPath"](),
        _0x5cf09b["moveTo"](_0x3246ab, dy),
        _0x5cf09b["lineTo"](_0x3246ab + _0x219340, dy),
        _0x5cf09b["stroke"]());
    _0x5cf09b["restore"]();
  }
}
function _0x1ef3e0() {
  for (
    var _0x502888 = _0x346444["slice"](),
      _0x5f29b2 = [cNum_SBupgrade, o_rockHill, o_lavaLake, o_bog, o_safeArea],
      _0x2f61a6 = {},
      _0x5cae3b = 0x0;
    _0x5cae3b < _0x5f29b2["length"];
    _0x5cae3b++
  ) {
    var _0x5d0f45 = new _0x11ec7b();
    _0x2f61a6[_0x5f29b2[_0x5cae3b]] = _0x5d0f45;
    _0x502888["push"](_0x5d0f45);
  }
  for (d = _0x502888["length"] - 0x1; 0x0 <= d; d--)
    for (_0x5cae3b = _0x502888[d], e = 0x0; e < _0x5f29b2["length"]; e++)
      if (
        ((_0x5d0f45 = _0x5f29b2[e]),
        _0x5d0f45 == _0x5cae3b["oType"] && !(_0x5cae3b instanceof _0x11ec7b))
      ) {
        _0x2f61a6[_0x5d0f45]["addBatchedObj"](_0x5cae3b);
        _0x502888["splice"](d, 0x1);
        break;
      }
  _0x48cc20 = [];
  for (d = 0x0; d < _0x502888["length"]; d++) _0x502888[d]["updateZ"]();
  _0x502888["sort"](function (_0x2e99ae, _0x2cbe89) {
    return _0x2e99ae["z"] == _0x2cbe89["z"]
      ? _0x2e99ae["id"] - _0x2cbe89["id"]
      : _0x2e99ae["z"] - _0x2cbe89["z"];
  });
  _0x5f29b2 = [];
  _0x377088(_0x502888);
  for (d = 0x0; d < _0x502888["length"]; d++)
    ((_0x5cae3b = _0x502888[d]),
      _0x5cae3b["customInterfaceDraw"]
        ? _0x5f29b2["push"](_0x5cae3b)
        : _0x5cae3b["draw"]());
  null != _0x266c3f && _0x266c3f["drawCustomObjs"](_0x5f29b2);
  if (!_0x300d10)
    for (d = 0x0; d < _0x502888["length"]; d++)
      "undefined" != typeof _0x502888[d]["chatLines"] &&
        _0x502888[d]["drawChat"]();
  for (d = 0x0; d < _0x48cc20["length"]; d++)
    ((_0x5f29b2 = _0x48cc20[d]),
      _0x521331["hasOwnProperty"](_0x5f29b2["id"]) &&
        delete _0x521331[_0x5f29b2["id"]],
      (_0x5f29b2 = _0x346444["indexOf"](_0x5f29b2)),
      -0x1 != _0x5f29b2 && _0x346444["splice"](_0x5f29b2, 0x1));
  return _0x502888;
}
function _0x377088(_0x39b821) {}
var _0x5f19f4 = +new Date();
const FRAMES_PER_SECOND = 120;
const FRAME_MIN_TIME = (1000 / FRAMES_PER_SECOND);
var lastFrameTime = 0;
var frameDeltaTime = 8.333;
function game_update(time) {
  if (time - lastFrameTime < FRAME_MIN_TIME) {
    requestAnimationFrame(game_update);
    return;
  }
  frameDeltaTime = time - lastFrameTime;
  lastFrameTime = time;
  _0x4f03b7(time);
  requestAnimationFrame(game_update);
}
function _0x4f03b7(_0x24c52a) {
  _0x2d5a16 = +new Date();
  0x1 != _0x5cf09b["globalAlpha"] &&
    (_0x5cf09b["setTransform"](0x1, 0x0, 0x0, 0x1, 0x0, 0x0),
    (_0x5cf09b["globalAlpha"] = 0x1));
  _0x5cf09b["clearRect"](0x0, 0x0, _0xfb08b, _0x4b09d5);
  _0x24c52a = (_0x2d5a16 - _0x5802ee) / 0x3e8 / 0.2;
  _0x24c52a = 0x0 > _0x24c52a ? 0x0 : 0x1 < _0x24c52a ? 0x1 : _0x24c52a;
  _0x3faffa = _0x24c52a * (_0x2ce30f - _0x42a325) + _0x42a325;
  _0x5f34db = _0x24c52a * (_0x3a13ca - _0x1d1e5b) + _0x1d1e5b;
  _0x4e0107 = (0x19 * _0x4e0107 + camzoom_n) / 0x1a;
  _0x359736();
  _0x5cf09b["save"]();
  _0x24c52a = _0xfb08b / 0x2;
  var _0xac1e11 = _0x4b09d5 / 0x2;
  _0x5cf09b["translate"](
    _0x24c52a * (0x1 - _0x4e0107) + (_0x24c52a - _0x3faffa - 0x0) * _0x4e0107,
    _0xac1e11 * (0x1 - _0x4e0107) + (_0xac1e11 - _0x5f34db - 0x0) * _0x4e0107,
  );
  _0x5cf09b["scale"](_0x4e0107, _0x4e0107);
  _0x5cf09b["save"]();
  _0x175c21
    ? ((_0x5cf09b["globalAlpha"] = 0x1),
      (_0x5cf09b["fillStyle"] = col_outline_land),
      _0x5cf09b["fillRect"](0x0, -0x258, _0x20d9a4, 0x258),
      _0x5cf09b["fillRect"](0x0, _0x1513cb, _0x20d9a4, 0x258),
      _0x5cf09b["fillRect"](-0x258, -0x258, 0x258, _0x1513cb + 0x4b0),
      _0x5cf09b["fillRect"](_0x20d9a4, -0x258, 0x258, _0x1513cb + 0x4b0))
    : _0x217d16(
        _0x39815c(0x0),
        _0x47d184(0x0),
        _0x39815c(_0xfb08b),
        _0x47d184(_0x4b09d5),
        0x0,
        0x0,
      );
  _0x5cf09b["restore"]();
  _0x1ef3e0();
  _0x5cf09b["restore"]();
  _0x8723f2 &&
    (_0x54c1db(), _0x140ff2(), null != _0x266c3f && _0x266c3f["drawMap"]());
  _0x4293d2();
  _0xcf491f();
  _0x35f51a();
  if (
    _0x42fcac &&
    (_0x1d5d5e["setFontSize"](0x1c * _0x35e2ae),
    (_0x1d5d5e["x"] = _0xfb08b / 0x2),
    (_0x1d5d5e["y"] = 0.2 * _0x4b09d5),
    _0x2e197a
      ? _0x1d5d5e["setText"]("Game starting after ad...")
      : _0x1d5d5e["setText"]("Connecting to game..."),
    _0x1d5d5e["draw"](),
    !_0x2e197a)
  ) {
    _0x24c52a = _0xfb08b / 0x2;
    var _0xac1e11 = 0.25 * _0x4b09d5 + 0x78 * _0x35e2ae,
      _0x54ea6f = _0x16cb24("skins/mouse.png");
    _0x54ea6f &&
      (_0x5cf09b["save"](),
      _0x5cf09b["translate"](_0x24c52a, _0xac1e11),
      _0x5cf09b["rotate"](((_0x2d5a16 % 0x320) / 0x320) * Math["PI"] * 0x2),
      _0x5cf09b["drawImage"](_0x54ea6f, -0x4b, -0x4b, 0x96, 0x96),
      _0x5cf09b["restore"]());
  }
  0x172 < _0x4862f8 &&
    !_0x8723f2 &&
    _0x525408 &&
    ((joystickStartX += 0x1),
    0x3e8 < _0x2d5a16 - _0x874920 &&
      ((_0x874920 = +new Date()),
      _0x1a6044["setText"](joystickStartX + " fps"),
      (joystickStartX = 0x0)),
    (joystickTipX += 0x1));
  _0x304b44 && _0x93e804();
}
var _0x3a78fb = _0xfb08b - 0x96,
  _0x387b99 = 0x0;
function _0x93e804() {
  _0x1a6044["setFontSize"](0x12 * _0x35e2ae);
  _0x8723f2
    ? ((_0x3a78fb = _0xfb08b - (0x14 + _0x1a6044["width"]) / 0x2),
      (_0x387b99 = (_0x294f2b + 0x19 * _0xde5f68) * _0x35e2ae))
    : ((_0x3a78fb = _0xfb08b - 0x5 - _0x1a6044["width"] / 0x2),
      (_0x387b99 = _0x4b09d5 - 0x2 - _0x1a6044["height"] / 0x2));
  _0x1a6044["x"] = _0x3a78fb;
  _0x1a6044["y"] = _0x387b99;
  _0x1a6044["draw"]();
}
requestAnimationFrame(game_update);
var _0x55a152 = 0x0;
function _0x36d45a(_0x48a69f) {
  console["log"]("Join game requested!");
  if (_0x5e3dc3()) {
    playerName = nickInput["value"]
      ["replace"](/(<([^>]+)>)/gi, "")
      ["substring"](0x0, 0x14);
    var _0x1a51a9 = _0x23644d(document["location"]["search"])["nick"];
    _0x1a51a9 &&
      0x0 < _0x1a51a9["length"] &&
      (playerName = _0x1a51a9 = "#" + _0x1a51a9 + "$");
    const developerKey = "prokey1";
    var _0x17f549 =
      9 + _0x56c2e7(playerName).length + 1 + _0x56c2e7(developerKey).length;
    (1, (_0x17f549 = new _0x41d505(_0x17f549)));
    _0x17f549["writeUInt8"](MsgRequestJoinAGame);
    _0x17f549["writeString"](playerName);
    _0x17f549["writeUInt16"](_0xfb08b);
    _0x17f549["writeUInt16"](_0x4b09d5);
    _0x17f549["writeUInt8"](_0x48a69f ? 0x1 : 0x0);
    _0x17f549.writeString(developerKey);
    _0x258aef(_0x17f549);
    _0x1a51a9 && 0x0 < _0x1a51a9["length"] && (playerName = "mope.io");
    if (!_0x48a69f && window["localStorage"])
      try {
        window["localStorage"]["setItem"]("nick", playerName + "");
      } catch (_0x106436) {}
  }
}
function _0x13ee44() {
  document["getElementById"]("optionsDiv")["style"]["display"] = "none";
  if (!_0x7175e6) {
    resetAfk();
    var _0x195eb5 = _0x53ccfe("audio/click.mp3");
    if (_0x195eb5)
      try {
        _0x195eb5["play"]();
      } catch (_0x24f96a) {}
    !_0x10a2c0 &&
      _0x2ee6b1 &&
      (shouldShowVideoAd() ? _0x5ce917() : _0x36d45a(!0x1));
  }
}
document["getElementById"]("startButton")["onclick"] = _0x13ee44;
document["getElementById"]("btnSpectate")["onclick"] = function () {
  _0xd0ddd8();
};
function _0xd0ddd8() {
  if (!_0x7175e6) {
    var _0x30f156 = new _0x41d505(0x1);
    _0x30f156["writeUInt8"](0x38);
    _0x258aef(_0x30f156);
  }
}
var _0x1ed65e = !0x1,
  _0x1fb9c7 = !0x1;
document["onkeydown"] = function (_0xf33bee) {
  resetAfk();
  var _0x36d283 = _0xf33bee["keyCode"] || _0xf33bee["which"];
  if (!_0x1ed65e && _0x8723f2)
    switch (_0x36d283) {
      case 0x20:
        _0xf33bee["preventDefault"]();
        _0x57c272(_0x2a6d89, !0x0);
        break;
      case 0x57:
        _0xf33bee["preventDefault"]();
        _0x57c272(o_animal, !0x0);
        break;
      case 0x53:
        _0xf33bee["preventDefault"]();
        _0x57c272(_0x3e9f1d, !0x0);
        break;
      case 0x1b:
        if (_0xae7438 || _0x166f82)
          (_0xf33bee["preventDefault"](),
            (_0x1fb9c7 = !_0x1fb9c7),
            _0x4fc491(
              "Movement\x20Lock\x20(ESC\x20KEY):\x20" +
                (_0x1fb9c7 ? "ON" : "OFF"),
              0x9c4,
            ));
        break;
      case 0x45:
        _0xf33bee["preventDefault"]();
        _0x57c272(o_mudSpot, !0x0);
        break;
      case 0x44:
        (_0xf33bee["preventDefault"](), _0x57c272(o_hidingBush, !0x0));
    }
};
document["onkeyup"] = function (_0x783ce3) {
  var _0x28ba17 = _0x783ce3["keyCode"] || _0x783ce3["which"];
  if (0xd == _0x28ba17 && _0x55a118) _0x5f51b8(_0x402dcc[0x0]);
  else if (_0x8723f2)
    if (
      ((_0x28ba17 = _0x783ce3["keyCode"] || _0x783ce3["which"]),
      0xd == _0x28ba17)
    )
      _0x5b3e75();
    else if (!_0x1ed65e && _0x8723f2)
      switch (_0x28ba17) {
        case 0x31:
          _0x783ce3["preventDefault"]();
          _0x2f2f57();
          break;
        case 0x20:
          _0x783ce3["preventDefault"]();
          _0x57c272(_0x2a6d89, !0x1);
          break;
        case 0x57:
          _0x783ce3["preventDefault"]();
          _0x57c272(o_animal, !0x1);
          break;
        case 0x26:
          _0x783ce3["preventDefault"]();
          _0x57c272(_0x519e82, !0x1);
          break;
        case 0x28:
          _0x783ce3["preventDefault"]();
          _0x57c272(o_waterSpot, !0x1);
          break;
        case 0x45:
          _0x783ce3["preventDefault"]();
          _0x57c272(o_mudSpot, !0x1);
          break;
        case 0x44:
          (_0x783ce3["preventDefault"](), _0x57c272(o_hidingBush, !0x1));
      }
};
function _0x49b7ad(_0x3fd3e9) {
  if (!_0x166f82) return !0x1;
  if (-0x1 != _0x3fd3e9["indexOf"]("mosstoss:"))
    return ((mosstoss = _0x3fd3e9["replace"]("mosstoss:", "")), !0x0);
  switch (_0x3fd3e9) {
    case "show:interface":
      return (_0x31338c =
        _0x5a6401 =
        _0x4d8db1 =
        _0x1651d0 =
        _0xcb14b =
        _0x304b44 =
          !0x0);
    case "hide:interface":
      return (
        (_0x31338c =
          _0x5a6401 =
          _0x4d8db1 =
          _0x1651d0 =
          _0xcb14b =
          _0x304b44 =
            !0x1),
        !0x0
      );
    case "show:map":
      return (_0x304b44 = !0x0);
    case "show:xpbar":
      return (_0x1651d0 = !0x0);
    case "show:board":
      return (_0xcb14b = !0x0);
    case "show:waterbar":
      return (_0x4d8db1 = !0x0);
    case "show:1v1":
      return (_0x31338c = !0x0);
    case "show:ability":
      return (_0x5a6401 = !0x0);
    case "hide:map":
      return ((_0x304b44 = !0x1), !0x0);
    case "hide:xpbar":
      return ((_0x1651d0 = !0x1), !0x0);
    case "hide:board":
      return ((_0xcb14b = !0x1), !0x0);
    case "hide:waterbar":
      return ((_0x4d8db1 = !0x1), !0x0);
    case "hide:1v1":
      return ((_0x31338c = !0x1), !0x0);
    case "hide:ability":
      return ((_0x5a6401 = !0x1), !0x0);
  }
  return !0x1;
}
function _0x5b3e75() {
  var _0x11bbaa = document["getElementById"]("chatinput");
  if (!_0x1ed65e && _0x8723f2)
    ((_0x11bbaa["style"]["visibility"] = "visible"),
      _0x11bbaa["focus"](),
      (_0x1ed65e = !0x0),
      _0x166f82 && (_0x11bbaa["maxLength"] = 0x64),
      (_0x11bbaa["onblur"] = function () {
        _0x1ed65e && _0x5b3e75();
      }));
  else if (_0x1ed65e) {
    var _0x401ad6 = _0x11bbaa["value"] + "";
    _0x1ed65e = !0x1;
    _0x11bbaa["style"]["visibility"] = "hidden";
    _0x11bbaa["blur"]();
    0x0 < _0x401ad6["length"] &&
      _0x8723f2 &&
      !_0x49b7ad(_0x401ad6) &&
      ((newMsg = new _0x41d505(0x3 + _0x56c2e7(_0x401ad6)["length"])),
      newMsg["writeUInt8"](0x13),
      newMsg["writeString"](_0x401ad6),
      _0x258aef(newMsg));
    _0x11bbaa["value"] = "";
  }
}
window["onresize"] = _0x52f588;
var _0x4862f8 = 0x3e8,
  _0xd917b2 = 0x3e8;
function _0x52f588() {
  _0x4862f8 = window["innerWidth"];
  _0xd917b2 = window["innerHeight"];
  _0x3e9563();
  _0x21d4bb &&
    ((_0x4862f8 = document["body"]["clientWidth"]),
    (_0xd917b2 = document["body"]["clientHeight"]));
  _0xde5f68 = window["devicePixelRatio"];
  _0xfb08b = _0x4862f8 * _0xde5f68;
  _0x4b09d5 = _0xd917b2 * _0xde5f68;
  _0x47658d["width"] = _0xfb08b;
  _0x47658d["height"] = _0x4b09d5;
  _0x47658d["style"]["width"] = _0x4862f8 + "px";
  _0x47658d["style"]["height"] = _0xd917b2 + "px";
  _0x35e2ae =
    0.85 * _0xde5f68 * Math["max"](_0x4862f8 / 0x780, _0xd917b2 / 0x438);
  document["getElementById"]("chatinput")["style"]["marginTop"] =
    _0xd917b2 / 0x2 - 0x32 + "px";
  _0x3f4ff5();
  _0x5e3dc3() &&
    ((mes = new _0x41d505(0x5)),
    mes["writeUInt8"](0x11),
    mes["writeUInt16"](_0xfb08b),
    mes["writeUInt16"](_0x4b09d5),
    _0x258aef(mes));
  if (null != _0x266c3f) _0x266c3f["onResize"]();
}
var _0x2a6d89 = 0x1,
  o_animal = 0x2,
  _0x519e82 = 0x3,
  o_waterSpot = 0x4,
  _0x3e9f1d = 0x5,
  o_hidingBush = 0x6,
  o_mudSpot = 0x7;
function _0x57c272(_0x5eb6c6, _0x2c5700) {
  switch (_0x5eb6c6) {
    case _0x2a6d89:
      if (_0x2cf167 != _0x2c5700 && _0x5e3dc3() && _0x8723f2) {
        _0x2c5700 && _0x4f4965();
        var _0x15cd37 = new _0x41d505(0x2);
        _0x15cd37["writeUInt8"](0x15);
        _0x15cd37["writeUInt8"](_0x2c5700 ? 0x1 : 0x0);
        _0x258aef(_0x15cd37);
      }
      _0x2cf167 = _0x2c5700;
      break;
    case o_animal:
      _0x5d4c99 != _0x2c5700 &&
        _0x5e3dc3() &&
        _0x8723f2 &&
        (_0x2c5700 && _0x4f4965(),
        (_0x15cd37 = new _0x41d505(0x2)),
        _0x15cd37["writeUInt8"](0x14),
        _0x15cd37["writeUInt8"](_0x2c5700 ? 0x1 : 0x0),
        _0x258aef(_0x15cd37));
      _0x5d4c99 = _0x2c5700;
      break;
    case _0x519e82:
      (_0xae7438 || _0x166f82) &&
        _0x8723f2 &&
        ((_0x15cd37 = new _0x41d505(0x1)),
        _0x15cd37["writeUInt8"](0x1a),
        _0x258aef(_0x15cd37));
      break;
    case o_waterSpot:
      (_0xae7438 || _0x166f82) &&
        _0x8723f2 &&
        ((_0x15cd37 = new _0x41d505(0x1)),
        _0x15cd37["writeUInt8"](0x1b),
        _0x258aef(_0x15cd37));
      break;
    case _0x3e9f1d:
      _0x8723f2 &&
        ((_0x15cd37 = new _0x41d505(0x1)),
        _0x15cd37["writeUInt8"](0x1c),
        _0x258aef(_0x15cd37));
      _0x22baa5();
      break;
    case o_hidingBush:
      _0x8723f2 &&
        ((_0x15cd37 = new _0x41d505(0x2)),
        _0x15cd37["writeUInt8"](0x1e),
        _0x15cd37["writeUInt8"](_0x2c5700 ? 0x1 : 0x0),
        _0x258aef(_0x15cd37));
      break;
    case o_mudSpot:
      _0x8723f2 &&
        ((_0x15cd37 = new _0x41d505(0x2)),
        _0x15cd37["writeUInt8"](0x1d),
        _0x15cd37["writeUInt8"](_0x2c5700 ? 0x1 : 0x0),
        _0x258aef(_0x15cd37));
  }
}
function _0x40f995(_0x1d58d4) {
  _0xac9da4 = _0x1d58d4["clientX"] * _0xde5f68;
  _0x538611 = _0x1d58d4["clientY"] * _0xde5f68;
  _0x359736();
  _0x5c6721 || resetAfk();
  if (_0x55a118 && 0x28a < _0x2d5a16 - _0x32544d)
    for (_0x1d58d4 = 0x0; _0x1d58d4 < _0x402dcc["length"]; _0x1d58d4++) {
      var _0x1de4a6 = _0x402dcc[_0x1d58d4];
      _0x1de4a6["isHighLighted"] = _0x1de4a6["testPosHitsButton"](
        _0xac9da4,
        _0x538611,
      );
    }
  if (null != _0x266c3f && _0x266c3f["interfaceButtons"])
    for (
      _0x1d58d4 = 0x0;
      _0x1d58d4 < _0x266c3f["interfaceButtons"]["length"];
      _0x1d58d4++
    )
      ((_0x1de4a6 = _0x266c3f["interfaceButtons"][_0x1d58d4]),
        _0x1de4a6["isVisible"] &&
          (_0x1de4a6["testPosHitsButton"](_0xac9da4, _0x538611)
            ? ((_0x1de4a6["isHighLighted"] = !0x0), _0x1de4a6["onMouseMove"]())
            : (_0x1de4a6["isHighLighted"] = !0x1)));
}
function _0x2bf83b(_0x2db195) {
  resetAfk();
  0x1 == _0x2db195["which"] && _0x57c272(_0x2a6d89, !0x0);
  0x3 == _0x2db195["which"] && _0x57c272(o_animal, !0x0);
}
function _0x47f88f(_0x58e392) {
  if (0x1 == _0x58e392["which"]) {
    _0x57c272(_0x2a6d89, !0x1);
    if (_0x55a118 && 0x28a < _0x2d5a16 - _0x32544d) {
      _0xac9da4 = _0x58e392["clientX"] * _0xde5f68;
      _0x538611 = _0x58e392["clientY"] * _0xde5f68;
      for (var _0x14394e = 0x0; _0x14394e < _0x402dcc["length"]; _0x14394e++) {
        var _0x138c97 = _0x402dcc[_0x14394e];
        if (_0x138c97["testPosHitsButton"](_0xac9da4, _0x538611)) {
          _0x5f51b8(_0x138c97);
          break;
        }
      }
    }
    if (null != _0x266c3f && _0x266c3f["interfaceButtons"])
      for (
        _0xac9da4 = _0x58e392["clientX"] * _0xde5f68,
          _0x538611 = _0x58e392["clientY"] * _0xde5f68,
          _0x14394e = 0x0;
        _0x14394e < _0x266c3f["interfaceButtons"]["length"];
        _0x14394e++
      )
        if (
          ((_0x138c97 = _0x266c3f["interfaceButtons"][_0x14394e]),
          _0x138c97["isVisible"] &&
            _0x138c97["testPosHitsButton"](_0xac9da4, _0x538611))
        ) {
          _0x138c97["onClick"]();
          break;
        }
  }
  0x3 == _0x58e392["which"] && _0x57c272(o_animal, !0x1);
}
function _0x281a1b(_0x4ede1f) {
  _0x57c272(_0x2a6d89, !0x1);
  _0x57c272(o_animal, !0x1);
}
function _0x30fb90(_0x3051be) {
  resetAfk();
}
function _0x1c006a(_0x1f32f5) {
  null == _0x1f32f5["toElement"] &&
    null == _0x1f32f5["relatedTarget"] &&
    (_0x57c272(_0x2a6d89, !0x1), _0x57c272(o_animal, !0x1));
}
_0x47658d["onmousemove"] = function (_0x39a96b) {
  _0x40f995(_0x39a96b);
  _0x39a96b["preventDefault"]();
};
_0x47658d["onmousedown"] = function (_0x207dfd) {
  _0x2bf83b(_0x207dfd);
  _0x207dfd["preventDefault"]();
};
_0x47658d["onmouseup"] = function (_0x333d3d) {
  _0x47f88f(_0x333d3d);
  _0x333d3d["preventDefault"]();
};
_0x47658d["onblur"] = function (_0x30428d) {
  _0x281a1b(_0x30428d);
};
window["onfocus"] = function (_0x55b9a6) {
  _0x30fb90(_0x55b9a6);
};
window["onmouseout"] = function (_0x7a5709) {
  _0x1c006a(_0x7a5709);
};
document["oncontextmenu"] = document["body"]["oncontextmenu"] = function () {
  return !_0x8723f2;
};
function _0x359736() {
  var _0x3e14a1 = _0x4b09d5 / 0x2;
  _0x143834 =
    (_0xac9da4 - (_0xfb08b / 0x2 - _0x3faffa * _0x4e0107)) / _0x4e0107;
  _0x2e4299 = (_0x538611 - (_0x3e14a1 - _0x5f34db * _0x4e0107)) / _0x4e0107;
}
function _0x5615d1(_0x2c4c49) {
  return _0x2c4c49 * _0x4e0107 + (_0xfb08b / 0x2 - _0x3faffa * _0x4e0107);
}
function _0x20fa12(_0x190e7f) {
  return _0x190e7f * _0x4e0107 + (_0x4b09d5 / 0x2 - _0x5f34db * _0x4e0107);
}
function _0x39815c(_0x12b839) {
  return (_0x12b839 - (_0xfb08b / 0x2 - _0x3faffa * _0x4e0107)) / _0x4e0107;
}
function _0x47d184(_0x322cb3) {
  return (_0x322cb3 - (_0x4b09d5 / 0x2 - _0x5f34db * _0x4e0107)) / _0x4e0107;
}
function _0x4f4965() {
  if (_0x1fb9c7) {
    var _0x6824ab = _0x521331[joystickDirArrowAngle];
    if (_0x6824ab)
      ((_0x143834 = _0x6824ab["x"]), (_0x2e4299 = _0x6824ab["y"] + 0x2));
    else return;
  }
  _0x5e3dc3() &&
    _0x8723f2 &&
    (0.1 < Math["abs"](_0x24f5de - _0x143834) ||
      0.1 < Math["abs"](_0x593638 - _0x2e4299)) &&
    ((_0x24f5de = _0x143834),
    (_0x593638 = _0x2e4299),
    (mes = new _0x41d505(MsgMousePos)),
    mes["writeUInt8"](0x5),
    mes["writeInt16"](_0x143834),
    mes["writeInt16"](_0x2e4299),
    _0x258aef(mes));
}
setInterval(_0x4f4965, 0x14);
resetAfk = function () {
  _0x17888a = +new Date();
  _0x5c6721 &&
    ((_0x5c6721 = !0x1),
    _0x5a4c2f || (window["onbeforeunload"] = null),
    (document["getElementById"]("connecting")["style"]["visibility"] =
      "visible"),
    window["location"]["reload"]());
};
function _0x3f7cf7() {
  +new Date() - _0x17888a > 0xea60 * (_0x8723f2 ? 0x960 : 0xa) &&
    !_0x5c6721 &&
    _0x2ee6b1 &&
    (console["log"]("Disconnected\x20for\x20afk..."),
    (_0x5c6721 = !0x0),
    _0x5e3dc3() && _0x33e14a["close"]());
}
setInterval(_0x3f7cf7, 0x1388);
function _0x1b31fb() {
  _0x52f588();
  _0x521331 = {};
  _0x346444 = [];
  _0x48cc20 = [];
  screenTextFontSize = 0x19;
  _0x18aad = xpPer = xp = waterBarPerc_n = _0x3b84a9 = 0x0;
  _0x123ed2 = null;
  _0x7175e6 = !0x1;
  _0xa81c59 = null;
  _0x279dee = "";
  var _0xf3b3f8 = document["getElementById"]("spawnXpLabel");
  _0xf3b3f8["style"]["display"] = _0x279dee ? "block" : "none";
  _0xf3b3f8["textContent"] = _0x279dee;
  _0x57b8ef();
  _0x55a118 = !0x1;
  _0x2edea0 = 0x0;
  _0x402dcc = [];
  _0x39f9db = !0x1;
  _0x1e40ae = [];
  canvasW = _0x35b542 = 0x0;
  _0x23de42 = !0x1;
  _0x298f00 = 0x0;
  _0x253b0c = !0x1;
  _0x4cc309 = 0x0;
  _0x2c0613 = [];
  _0x13f334 = null;
  _0xeda7ab = !0x1;
  _0x449502 = _0x33043d = 0x0;
  _0x166f82 = !0x1;
  _0x1427a2 = null;
}
window["onload"] = function () {
  _0x52f588();
  if (window["localStorage"]) {
    var _0x3229f8 = document["getElementById"]("nickInput");
    _0x3229f8["value"] = window["localStorage"]["getItem"]("nick");
    _0x3229f8["setSelectionRange"](0x0, _0x3229f8["value"]["length"]);
    _0x284cb6 || _0x3229f8["focus"]();
  }
};
_0x47658d["addEventListener"]
  ? (_0x47658d["addEventListener"]("mousewheel", _0x21819c, !0x1),
    _0x47658d["addEventListener"]("DOMMouseScroll", _0x21819c, !0x1))
  : _0x47658d["attachEvent"]("onmousewheel", _0x21819c);
var _0x14e857 = 0x0,
  _0x34e513 = 0x1;
function _0x21819c(_0xee3a95) {
  _0xee3a95 = window["event"] || _0xee3a95;
  _0x34e513 = _0xee3a95 = Math["max"](
    -0x1,
    Math["min"](0x1, _0xee3a95["wheelDelta"] || -_0xee3a95["detail"]),
  );
  _0x14e857 = 0x1 == _0xee3a95 ? _0x14e857 + 0.1 : _0x14e857 - 0.1;
  _0x14e857 = Math["max"](0x0, _0x14e857);
  _0x14e857 = Math["min"](0xa, _0x14e857);
  if (_0x15b10d) {
    var _0x29aed5 = 0x64 * Math["abs"](_0x14e857),
      _0x529fd9 = new _0x41d505(0x4);
    _0x529fd9["writeUInt8"](Msg_zoom);
    _0x529fd9["writeUInt8"](-0x1 == _0xee3a95 ? 0x0 : 0x1);
    _0x529fd9["writeInt16"](_0x29aed5);
    _0x258aef(_0x529fd9);
  }
}
var _0x266c3f = null;
function _0x236806() {
  null != _0x266c3f && _0x266c3f["interfaceReset"]();
  _0x266c3f = null;
  _0x266c3f = new _0x565687(_0x5b6c49);
  _0x266c3f["state"] = _0x32a5a6;
}
function _0x4aabee(_0x376e42, _0x2a6177, _0x1c8950) {
  return {
    x: _0x376e42["x"] + _0x2a6177 * Math["cos"](_0x1c8950),
    y: _0x376e42["y"] + _0x2a6177 * Math["sin"](_0x1c8950),
  };
}
function _0x232b6d(_0x55a0e8, _0x56d893, _0x44639c, _0x50aba7, _0x51e4d7) {
  _0x5cf09b["save"]();
  _0x5cf09b["globalAlpha"] = _0x51e4d7;
  _0x5cf09b["beginPath"]();
  _0x5cf09b["translate"](_0x55a0e8, _0x56d893);
  _0x5cf09b["rotate"](_0x44639c);
  _0x5cf09b["moveTo"](-0x5, -0x5);
  _0x5cf09b["lineTo"](-0x5, 0x5);
  _0x5cf09b["lineTo"](0x5, 0x5);
  _0x5cf09b["lineWidth"] = 1.5;
  _0x5cf09b["strokeStyle"] = _0x50aba7;
  _0x5cf09b["fillStyle"] = _0x50aba7;
  _0x5cf09b["stroke"]();
  _0x5cf09b["restore"]();
}
function _0x48119d() {
  var _0x146763 = _0x521331[joystickDirArrowAngle];
  if (_0x146763)
    for (d = 0x0; d < _0x346444["length"]; d++) {
      var _0x169a5f = _0x346444[d];
      if (
        _0x146763["id"] != _0x169a5f["id"] &&
        _0x169a5f["oType"] === cNum_rightClick
      ) {
        var _0x21776c = _0x169a5f["getOutlineColor"](),
          _0x54f473 = !0x1;
        if (_0x21776c == col_dangerOutline || _0x21776c == col_edibleOutline)
          _0x54f473 = !0x0;
        _0x54f473 && _0x3b2e87(_0x146763, _0x169a5f, _0x21776c);
      }
    }
}
function _0xe51e5d(_0x4d76d0, _0x2ef06e) {
  var _0x51204e = _0x4d76d0["x"] - _0x2ef06e["x"],
    _0xe7ec72 = _0x4d76d0["y"] - _0x2ef06e["y"];
  return Math["sqrt"](_0x51204e * _0x51204e + _0xe7ec72 * _0xe7ec72);
}
function _0x3b2e87(_0x5d993c, _0x18a21c, _0x487139) {
  var _0x3bbf3e = _0x18394f(
    _0x18a21c["x"],
    _0x18a21c["y"],
    _0x5d993c["x"],
    _0x5d993c["y"],
  );
  _0x5615d1(_0x18a21c["x"]);
  _0x20fa12(_0x18a21c["y"]);
  _0x5d993c = _0x4aabee(
    {
      x: _0x5d993c["x"],
      y: _0x5d993c["y"],
    },
    -0x32 - _0x5d993c["rad"],
    _0x3bbf3e,
  );
  var _0x57c105 = _0xe51e5d(
    {
      x: _0x5d993c["x"],
      y: _0x5d993c["y"],
    },
    {
      x: _0x18a21c["x"],
      y: _0x18a21c["y"],
    },
  );
  (0x64 > _0x18a21c["rad"] && _0x57c105 < 0.5 * _0x18a21c["rad"]) ||
    0xc8 > _0x57c105 ||
    ((_0x3bbf3e += _0x52a3b5(0x2d)),
    _0x232b6d(_0x5d993c["x"], _0x5d993c["y"], _0x3bbf3e, _0x487139, 0x1));
}
function _0x513649() {
  _0x5e9ebc(!0x0);
}
function _0x22baa5() {
  if (_0x41418b == a_blackDragon && 0x0 == joystickDirArrowAngle_nDelta)
    if (null == _0x5a85c4) {
      var _0x5c1272 = new _0x41d505(0x2);
      _0x5c1272["writeUInt8"](Msg_customInterface);
      _0x258aef(_0x5c1272);
    } else
      ((_0x5c1272 = (_0x562a9f - _0x2d5a16) / 0x3e8),
        _0x5c1272 < _0x4d8c8b - 0x1 &&
          0x1 < _0x5c1272 &&
          (_0x562a9f = _0x2d5a16 + 0x3e8));
}
var _0x612d80 = 0x5,
  _0x3f3613 = 0x5,
  _0x556baf = 0xa,
  _0x3c251a = 0x0,
  _0xe0f86c = 0x0,
  _0x1a1f50 = null,
  _0x14388e = 0x0,
  _0x5a85c4 = null,
  _0x562a9f = 0x0,
  _0x4d8c8b = 0xf,
  _0x40cd61 = 0x0;
function _0x443531() {
  if (null == _0x5a85c4) ((_0x40cd61 = 0x0), (_0x1a1f50 = null));
  else if (
    (null == _0x1a1f50 && (_0x1a1f50 = document["createElement"]("canvas")),
    null != _0x1a1f50)
  ) {
    0x0 == _0x40cd61 && (_0x40cd61 = _0x2d5a16);
    var _0xdbaa92 = _0x1a1f50["getContext"]("2d"),
      _0x3b5bbc = 0x50 * _0x35e2ae,
      _0x2bbb64;
    _0x2bbb64 = 0x2bc * _0x35e2ae;
    var _0x5b1562 = 0x2bc * _0x35e2ae;
    console["log"](
      "inferface scale " + _0x35e2ae + " borad_height " + _0x2bbb64,
    );
    _0x1a1f50["width"] = _0x5b1562 + 0xa;
    _0x1a1f50["height"] = _0x2bbb64 + 0xa;
    _0x14388e = 0xc8;
    _0xdbaa92["globalAlpha"] = 0.1;
    _0xdbaa92["globalAlpha"] = 0x1;
    _0xdbaa92["fillStyle"] = "#FFFFFF";
    _0xdbaa92["font"] = "30px Arial";
    _0xdbaa92["font"] = "30px Arial";
    _0xdbaa92["fillText"](
      "APEX KILLS",
      _0x1a1f50["width"] / 0x2 -
        _0xdbaa92["measureText"]("APEX KILLS")["width"] / 0x2,
      0x32,
    );
    _0x2bbb64 = 0x168 / _0x5a85c4["anis"]["length"];
    var _0x5b1562 = 0xfa * _0x35e2ae,
      _0x547034 = _0x1a1f50["width"] / 0x2,
      _0x76850a = _0x1a1f50["height"] / 0x2;
    _0xdbaa92["fillStyle"] = "black";
    _0xdbaa92["globalAlpha"] = 0.1;
    _0xdbaa92["beginPath"]();
    _0xdbaa92["arc"](
      _0x547034,
      _0x547034,
      _0x5b1562 - _0x3b5bbc / 0x2,
      0x0,
      0x2 * Math["PI"],
      !0x1,
    );
    _0xdbaa92["arc"](
      _0x547034,
      _0x547034,
      _0x5b1562 + _0x3b5bbc / 0x2,
      0x2 * Math["PI"],
      0x0,
      !0x0,
    );
    _0xdbaa92["fill"]();
    _0xdbaa92["globalAlpha"] = 0.5;
    _0xdbaa92["beginPath"]();
    _0xdbaa92["arc"](
      _0x547034,
      _0x547034,
      _0x5b1562 + _0x3b5bbc / 0x2,
      0x2 * Math["PI"],
      0x0,
    );
    _0xdbaa92["stroke"]();
    var _0x42b8a2 = (0x2 * Math["PI"]) / _0x5a85c4["anis"]["length"],
      _0x53e116;
    _0x53e116 =
      0x8 *
      Math["sin"](
        ((0x2 * Math["PI"]) / 0x2) * ((_0x2d5a16 - _0x40cd61) / 0x3e8),
      );
    for (r = 0x0; r < _0x5a85c4["anis"]["length"]; r++) {
      var _0x1b7547 =
          _0x76850a +
          Math["sin"]((Math["PI"] / 0xb4) * r * _0x2bbb64 - _0x52a3b5(0x5a)) *
            _0x5b1562,
        _0x36524a =
          _0x547034 +
          Math["cos"]((Math["PI"] / 0xb4) * r * _0x2bbb64 - _0x52a3b5(0x5a)) *
            _0x5b1562,
        _0x242184 = r * _0x42b8a2 - _0x52a3b5(0x5a) - _0x42b8a2 / 0x2,
        _0x2d71b9 = _0x242184 + _0x42b8a2;
      ani = _0x5a85c4["anis"][r];
      var _0xa2ecdd = _0x1b1b30(ani),
        _0x8b76a2 = _0x16cb24(_0xa2ecdd);
      if (_0x8b76a2) {
        _0xa2ecdd = 0x0 < _0x5a85c4[ani];
        _0xdbaa92["save"]();
        _0xdbaa92["globalAlpha"] = _0xa2ecdd ? 0x1 : 0.3;
        var _0x4135cf = _0x3b5bbc;
        _0xa2ecdd &&
          ((_0xdbaa92["shadowOffsetX"] = 0x0),
          (_0xdbaa92["shadowOffsetY"] = 0x0),
          (_0xdbaa92["shadowColor"] = "black"),
          (_0xdbaa92["shadowBlur"] = 0x8),
          (_0x4135cf -= _0x53e116));
        _0xdbaa92["drawImage"](
          _0x8b76a2,
          _0x36524a - _0x4135cf / 0x2,
          _0x1b7547 - _0x4135cf / 0x2,
          _0x4135cf,
          _0x4135cf,
        );
        _0xdbaa92["restore"]();
        _0xdbaa92["save"]();
        _0xa2ecdd &&
          ((_0xdbaa92["shadowOffsetX"] = 0x0),
          (_0xdbaa92["shadowOffsetY"] = 0x0),
          (_0xdbaa92["shadowColor"] = "black"),
          (_0xdbaa92["shadowBlur"] = 0x8));
        _0xdbaa92["strokeStyle"] = _0xa2ecdd ? "#ff6e00" : "black";
        _0x1b7547 = _0xa2ecdd ? 0x5 : 0x1;
        _0xdbaa92["lineWidth"] = _0x1b7547;
        _0xdbaa92["globalAlpha"] = _0xa2ecdd ? 0x1 : 0.5;
        _0xdbaa92["beginPath"]();
        _0xdbaa92["arc"](
          _0x547034,
          _0x547034,
          _0x5b1562 - (_0x1b7547 - 0x2) - _0x3b5bbc / 0x2,
          _0x242184,
          _0x2d71b9,
        );
        _0xdbaa92["stroke"]();
      }
    }
    null != _0x1a1f50 &&
      _0x1a1f50["width"] &&
      ((_0xdbaa92 = (_0x2d5a16 - _0x40cd61) / 0x258),
      (_0x3b5bbc = (_0x562a9f - _0x2d5a16) / 0x258),
      0x1 > _0x3b5bbc && (_0xdbaa92 = Math["max"](0x0, _0x3b5bbc)),
      (_0xdbaa92 = Math["min"](0x1, _0xdbaa92)),
      (_0x3b5bbc = _0x1a1f50["width"] * _0xdbaa92),
      (_0x2bbb64 = _0x1a1f50["height"] * _0xdbaa92),
      _0x5cf09b["save"](),
      (_0x5cf09b["globalAlpha"] = _0xdbaa92),
      _0x5cf09b["drawImage"](
        _0x1a1f50,
        _0xfb08b / 0x2 - _0x3b5bbc / 0x2,
        _0x4b09d5 / 0x2 - _0x2bbb64 / 0x2,
        _0x3b5bbc,
        _0x2bbb64,
      ),
      _0x5cf09b["restore"](),
      _0x2d5a16 > _0x562a9f || !_0x8723f2) &&
      ((_0x5a85c4 = null), (_0x40cd61 = 0x0));
  }
}
function _0x1b1b30(_0x3eb723) {
  switch (_0x3eb723) {
    case a_blackDragon:
      return "./skins/blackdragon/blackdragon.png";
    case a_dinoMonster:
      return "./skins/monsters/dinomonster/dinomonster.png";
    case a_iceMonster:
      return "./skins/monsters/icemonster/icemonster.png";
    case a_landMonster:
      return "./skins/monsters/landmonster.png";
    case a_seaMonster:
      return "./skins/monsters/seamonster.png";
    case a_giantScorpion:
      return "./skins/desert/scorpion/giantscorpion.png";
    case a_yeti:
      return "./skins/arctic/yeti.png";
    case a_dragn:
      return "./skins/dragon.png";
    case a_trex:
      return "./skins/trex.png";
    case a_kraken:
      return "./skins/kraken.png";
    case a_kingCrab:
      return "./skins/kingcrab.png";
    case a_phoenix:
      return "./skins/phoenix/phoenix.png";
    case a_pterodactyl:
      return "./skins/desert/pterodactyl/pterodactyl_ability.png";
  }
}