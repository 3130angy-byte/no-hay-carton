import { Loader as xe, LoaderUtils as H, FileLoader as ce, MeshPhysicalMaterial as le, Vector2 as ue, Color as w, SpotLight as Se, PointLight as Re, DirectionalLight as Ae, ImageBitmapLoader as ye, TextureLoader as Le, InterleavedBuffer as _e, InterleavedBufferAttribute as be, BufferAttribute as J, RGBFormat as we, LinearMipmapLinearFilter as fe, NearestMipmapLinearFilter as Ne, LinearMipmapNearestFilter as Ie, NearestMipmapNearestFilter as Oe, LinearFilter as de, NearestFilter as Fe, RepeatWrapping as X, MirroredRepeatWrapping as Ce, ClampToEdgeWrapping as Pe, PointsMaterial as Ue, Material as Z, LineBasicMaterial as Ge, MeshStandardMaterial as Y, DoubleSide as ve, MeshBasicMaterial as v, sRGBEncoding as $, PropertyBinding as He, BufferGeometry as ke, SkinnedMesh as De, Mesh as Be, LineSegments as je, Line as Ke, LineLoop as Ve, Points as Xe, Group as K, PerspectiveCamera as ze, MathUtils as qe, OrthographicCamera as We, InterpolateDiscrete as Ye, InterpolateLinear as pe, AnimationClip as Qe, Bone as Je, Object3D as Ze, Matrix4 as he, TangentSpaceNormalMap as $e, Texture as et, VectorKeyframeTrack as tt, QuaternionKeyframeTrack as nt, NumberKeyframeTrack as st, FrontSide as it, TriangleFanDrawMode as me, Interpolant as rt, Skeleton as ot, Box3 as at, Vector3 as j, Sphere as ct, TriangleStripDrawMode as lt } from "three";
/*! open-dice-dnd (MIT). Includes GLTFLoader from the three.js r130 examples, MIT License, Copyright (c) 2010-2021 three.js authors. Full notices: THIRD_PARTY_NOTICES.txt */
class ut extends xe {
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
      return new ht(t);
    }), this.register(function(t) {
      return new gt(t);
    }), this.register(function(t) {
      return new Tt(t);
    }), this.register(function(t) {
      return new mt(t);
    }), this.register(function(t) {
      return new dt(t);
    }), this.register(function(t) {
      return new Mt(t);
    });
  }
  load(e, t, i, n) {
    const s = this;
    let r;
    this.resourcePath !== "" ? r = this.resourcePath : this.path !== "" ? r = this.path : r = H.extractUrlBase(e), this.manager.itemStart(e);
    const a = function(c) {
      n ? n(c) : console.error(c), s.manager.itemError(e), s.manager.itemEnd(e);
    }, o = new ce(this.manager);
    o.setPath(this.path), o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials), o.load(e, function(c) {
      try {
        s.parse(c, r, function(l) {
          t(l), s.manager.itemEnd(e);
        }, a);
      } catch (l) {
        a(l);
      }
    }, i, a);
  }
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  setDDSLoader() {
    throw new Error(
      'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".'
    );
  }
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  parse(e, t, i, n) {
    let s;
    const r = {}, a = {};
    if (typeof e == "string")
      s = e;
    else if (H.decodeText(new Uint8Array(e, 0, 4)) === ge) {
      try {
        r[T.KHR_BINARY_GLTF] = new Et(e);
      } catch (f) {
        n && n(f);
        return;
      }
      s = r[T.KHR_BINARY_GLTF].content;
    } else
      s = H.decodeText(new Uint8Array(e));
    const o = JSON.parse(s);
    if (o.asset === void 0 || o.asset.version[0] < 2) {
      n && n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const c = new Nt(o, {
      path: t || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let l = 0; l < this.pluginCallbacks.length; l++) {
      const f = this.pluginCallbacks[l](c);
      a[f.name] = f, r[f.name] = !0;
    }
    if (o.extensionsUsed)
      for (let l = 0; l < o.extensionsUsed.length; ++l) {
        const f = o.extensionsUsed[l], d = o.extensionsRequired || [];
        switch (f) {
          case T.KHR_MATERIALS_UNLIT:
            r[f] = new pt();
            break;
          case T.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:
            r[f] = new Rt();
            break;
          case T.KHR_DRACO_MESH_COMPRESSION:
            r[f] = new xt(o, this.dracoLoader);
            break;
          case T.KHR_TEXTURE_TRANSFORM:
            r[f] = new St();
            break;
          case T.KHR_MESH_QUANTIZATION:
            r[f] = new At();
            break;
          default:
            d.indexOf(f) >= 0 && a[f] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + f + '".');
        }
      }
    c.setExtensions(r), c.setPlugins(a), c.parse(i, n);
  }
}
function ft() {
  let u = {};
  return {
    get: function(e) {
      return u[e];
    },
    add: function(e, t) {
      u[e] = t;
    },
    remove: function(e) {
      delete u[e];
    },
    removeAll: function() {
      u = {};
    }
  };
}
const T = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS: "KHR_materials_pbrSpecularGlossiness",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression"
};
class dt {
  constructor(e) {
    this.parser = e, this.name = T.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const e = this.parser, t = this.parser.json.nodes || [];
    for (let i = 0, n = t.length; i < n; i++) {
      const s = t[i];
      s.extensions && s.extensions[this.name] && s.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, s.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const t = this.parser, i = "light:" + e;
    let n = t.cache.get(i);
    if (n) return n;
    const s = t.json, o = ((s.extensions && s.extensions[this.name] || {}).lights || [])[e];
    let c;
    const l = new w(16777215);
    o.color !== void 0 && l.fromArray(o.color);
    const f = o.range !== void 0 ? o.range : 0;
    switch (o.type) {
      case "directional":
        c = new Ae(l), c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      case "point":
        c = new Re(l), c.distance = f;
        break;
      case "spot":
        c = new Se(l), c.distance = f, o.spot = o.spot || {}, o.spot.innerConeAngle = o.spot.innerConeAngle !== void 0 ? o.spot.innerConeAngle : 0, o.spot.outerConeAngle = o.spot.outerConeAngle !== void 0 ? o.spot.outerConeAngle : Math.PI / 4, c.angle = o.spot.outerConeAngle, c.penumbra = 1 - o.spot.innerConeAngle / o.spot.outerConeAngle, c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + o.type);
    }
    return c.position.set(0, 0, 0), c.decay = 2, o.intensity !== void 0 && (c.intensity = o.intensity), c.name = t.createUniqueName(o.name || "light_" + e), n = Promise.resolve(c), t.cache.add(i, n), n;
  }
  createNodeAttachment(e) {
    const t = this, i = this.parser, s = i.json.nodes[e], a = (s.extensions && s.extensions[this.name] || {}).light;
    return a === void 0 ? null : this._loadLight(a).then(function(o) {
      return i._getNodeRef(t.cache, a, o);
    });
  }
}
class pt {
  constructor() {
    this.name = T.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return v;
  }
  extendParams(e, t, i) {
    const n = [];
    e.color = new w(1, 1, 1), e.opacity = 1;
    const s = t.pbrMetallicRoughness;
    if (s) {
      if (Array.isArray(s.baseColorFactor)) {
        const r = s.baseColorFactor;
        e.color.fromArray(r), e.opacity = r[3];
      }
      s.baseColorTexture !== void 0 && n.push(i.assignTexture(e, "map", s.baseColorTexture));
    }
    return Promise.all(n);
  }
}
class ht {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    const i = this.parser.json.materials[e];
    return !i.extensions || !i.extensions[this.name] ? null : le;
  }
  extendMaterialParams(e, t) {
    const i = this.parser, n = i.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], r = n.extensions[this.name];
    if (r.clearcoatFactor !== void 0 && (t.clearcoat = r.clearcoatFactor), r.clearcoatTexture !== void 0 && s.push(i.assignTexture(t, "clearcoatMap", r.clearcoatTexture)), r.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = r.clearcoatRoughnessFactor), r.clearcoatRoughnessTexture !== void 0 && s.push(i.assignTexture(t, "clearcoatRoughnessMap", r.clearcoatRoughnessTexture)), r.clearcoatNormalTexture !== void 0 && (s.push(i.assignTexture(t, "clearcoatNormalMap", r.clearcoatNormalTexture)), r.clearcoatNormalTexture.scale !== void 0)) {
      const a = r.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new ue(a, -a);
    }
    return Promise.all(s);
  }
}
class mt {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    const i = this.parser.json.materials[e];
    return !i.extensions || !i.extensions[this.name] ? null : le;
  }
  extendMaterialParams(e, t) {
    const i = this.parser, n = i.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], r = n.extensions[this.name];
    return r.transmissionFactor !== void 0 && (t.transmission = r.transmissionFactor), r.transmissionTexture !== void 0 && s.push(i.assignTexture(t, "transmissionMap", r.transmissionTexture)), Promise.all(s);
  }
}
class gt {
  constructor(e) {
    this.parser = e, this.name = T.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    const t = this.parser, i = t.json, n = i.textures[e];
    if (!n.extensions || !n.extensions[this.name])
      return null;
    const s = n.extensions[this.name], r = i.images[s.source], a = t.options.ktx2Loader;
    if (!a) {
      if (i.extensionsRequired && i.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return t.loadTextureImage(e, r, a);
  }
}
class Tt {
  constructor(e) {
    this.parser = e, this.name = T.EXT_TEXTURE_WEBP, this.isSupported = null;
  }
  loadTexture(e) {
    const t = this.name, i = this.parser, n = i.json, s = n.textures[e];
    if (!s.extensions || !s.extensions[t])
      return null;
    const r = s.extensions[t], a = n.images[r.source];
    let o = i.textureLoader;
    if (a.uri) {
      const c = i.options.manager.getHandler(a.uri);
      c !== null && (o = c);
    }
    return this.detectSupport().then(function(c) {
      if (c) return i.loadTextureImage(e, a, o);
      if (n.extensionsRequired && n.extensionsRequired.indexOf(t) >= 0)
        throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
      return i.loadTexture(e);
    });
  }
  detectSupport() {
    return this.isSupported || (this.isSupported = new Promise(function(e) {
      const t = new Image();
      t.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", t.onload = t.onerror = function() {
        e(t.height === 1);
      };
    })), this.isSupported;
  }
}
class Mt {
  constructor(e) {
    this.name = T.EXT_MESHOPT_COMPRESSION, this.parser = e;
  }
  loadBufferView(e) {
    const t = this.parser.json, i = t.bufferViews[e];
    if (i.extensions && i.extensions[this.name]) {
      const n = i.extensions[this.name], s = this.parser.getDependency("buffer", n.buffer), r = this.parser.options.meshoptDecoder;
      if (!r || !r.supported) {
        if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return Promise.all([s, r.ready]).then(function(a) {
        const o = n.byteOffset || 0, c = n.byteLength || 0, l = n.count, f = n.byteStride, d = new ArrayBuffer(l * f), p = new Uint8Array(a[0], o, c);
        return r.decodeGltfBuffer(new Uint8Array(d), l, f, p, n.mode, n.filter), d;
      });
    } else
      return null;
  }
}
const ge = "glTF", U = 12, ee = { JSON: 1313821514, BIN: 5130562 };
class Et {
  constructor(e) {
    this.name = T.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const t = new DataView(e, 0, U);
    if (this.header = {
      magic: H.decodeText(new Uint8Array(e.slice(0, 4))),
      version: t.getUint32(4, !0),
      length: t.getUint32(8, !0)
    }, this.header.magic !== ge)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const i = this.header.length - U, n = new DataView(e, U);
    let s = 0;
    for (; s < i; ) {
      const r = n.getUint32(s, !0);
      s += 4;
      const a = n.getUint32(s, !0);
      if (s += 4, a === ee.JSON) {
        const o = new Uint8Array(e, U + s, r);
        this.content = H.decodeText(o);
      } else if (a === ee.BIN) {
        const o = U + s;
        this.body = e.slice(o, o + r);
      }
      s += r;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class xt {
  constructor(e, t) {
    if (!t)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = T.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
  }
  decodePrimitive(e, t) {
    const i = this.json, n = this.dracoLoader, s = e.extensions[this.name].bufferView, r = e.extensions[this.name].attributes, a = {}, o = {}, c = {};
    for (const l in r) {
      const f = q[l] || l.toLowerCase();
      a[f] = r[l];
    }
    for (const l in e.attributes) {
      const f = q[l] || l.toLowerCase();
      if (r[l] !== void 0) {
        const d = i.accessors[e.attributes[l]], p = k[d.componentType];
        c[f] = p, o[f] = d.normalized === !0;
      }
    }
    return t.getDependency("bufferView", s).then(function(l) {
      return new Promise(function(f) {
        n.decodeDracoFile(l, function(d) {
          for (const p in d.attributes) {
            const M = d.attributes[p], m = o[p];
            m !== void 0 && (M.normalized = m);
          }
          f(d);
        }, a, c);
      });
    });
  }
}
class St {
  constructor() {
    this.name = T.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, t) {
    return t.texCoord !== void 0 && console.warn('THREE.GLTFLoader: Custom UV sets in "' + this.name + '" extension not yet supported.'), t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 || (e = e.clone(), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = !0), e;
  }
}
class z extends Y {
  constructor(e) {
    super(), this.isGLTFSpecularGlossinessMaterial = !0;
    const t = [
      "#ifdef USE_SPECULARMAP",
      "	uniform sampler2D specularMap;",
      "#endif"
    ].join(`
`), i = [
      "#ifdef USE_GLOSSINESSMAP",
      "	uniform sampler2D glossinessMap;",
      "#endif"
    ].join(`
`), n = [
      "vec3 specularFactor = specular;",
      "#ifdef USE_SPECULARMAP",
      "	vec4 texelSpecular = texture2D( specularMap, vUv );",
      "	texelSpecular = sRGBToLinear( texelSpecular );",
      "	// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture",
      "	specularFactor *= texelSpecular.rgb;",
      "#endif"
    ].join(`
`), s = [
      "float glossinessFactor = glossiness;",
      "#ifdef USE_GLOSSINESSMAP",
      "	vec4 texelGlossiness = texture2D( glossinessMap, vUv );",
      "	// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture",
      "	glossinessFactor *= texelGlossiness.a;",
      "#endif"
    ].join(`
`), r = [
      "PhysicalMaterial material;",
      "material.diffuseColor = diffuseColor.rgb * ( 1. - max( specularFactor.r, max( specularFactor.g, specularFactor.b ) ) );",
      "vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );",
      "float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );",
      "material.specularRoughness = max( 1.0 - glossinessFactor, 0.0525 ); // 0.0525 corresponds to the base mip of a 256 cubemap.",
      "material.specularRoughness += geometryRoughness;",
      "material.specularRoughness = min( material.specularRoughness, 1.0 );",
      "material.specularColor = specularFactor;"
    ].join(`
`), a = {
      specular: { value: new w().setHex(16777215) },
      glossiness: { value: 1 },
      specularMap: { value: null },
      glossinessMap: { value: null }
    };
    this._extraUniforms = a, this.onBeforeCompile = function(o) {
      for (const c in a)
        o.uniforms[c] = a[c];
      o.fragmentShader = o.fragmentShader.replace("uniform float roughness;", "uniform vec3 specular;").replace("uniform float metalness;", "uniform float glossiness;").replace("#include <roughnessmap_pars_fragment>", t).replace("#include <metalnessmap_pars_fragment>", i).replace("#include <roughnessmap_fragment>", n).replace("#include <metalnessmap_fragment>", s).replace("#include <lights_physical_fragment>", r);
    }, Object.defineProperties(this, {
      specular: {
        get: function() {
          return a.specular.value;
        },
        set: function(o) {
          a.specular.value = o;
        }
      },
      specularMap: {
        get: function() {
          return a.specularMap.value;
        },
        set: function(o) {
          a.specularMap.value = o, o ? this.defines.USE_SPECULARMAP = "" : delete this.defines.USE_SPECULARMAP;
        }
      },
      glossiness: {
        get: function() {
          return a.glossiness.value;
        },
        set: function(o) {
          a.glossiness.value = o;
        }
      },
      glossinessMap: {
        get: function() {
          return a.glossinessMap.value;
        },
        set: function(o) {
          a.glossinessMap.value = o, o ? (this.defines.USE_GLOSSINESSMAP = "", this.defines.USE_UV = "") : (delete this.defines.USE_GLOSSINESSMAP, delete this.defines.USE_UV);
        }
      }
    }), delete this.metalness, delete this.roughness, delete this.metalnessMap, delete this.roughnessMap, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.specularMap = e.specularMap, this.specular.copy(e.specular), this.glossinessMap = e.glossinessMap, this.glossiness = e.glossiness, delete this.metalness, delete this.roughness, delete this.metalnessMap, delete this.roughnessMap, this;
  }
}
class Rt {
  constructor() {
    this.name = T.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS, this.specularGlossinessParams = [
      "color",
      "map",
      "lightMap",
      "lightMapIntensity",
      "aoMap",
      "aoMapIntensity",
      "emissive",
      "emissiveIntensity",
      "emissiveMap",
      "bumpMap",
      "bumpScale",
      "normalMap",
      "normalMapType",
      "displacementMap",
      "displacementScale",
      "displacementBias",
      "specularMap",
      "specular",
      "glossinessMap",
      "glossiness",
      "alphaMap",
      "envMap",
      "envMapIntensity",
      "refractionRatio"
    ];
  }
  getMaterialType() {
    return z;
  }
  extendParams(e, t, i) {
    const n = t.extensions[this.name];
    e.color = new w(1, 1, 1), e.opacity = 1;
    const s = [];
    if (Array.isArray(n.diffuseFactor)) {
      const r = n.diffuseFactor;
      e.color.fromArray(r), e.opacity = r[3];
    }
    if (n.diffuseTexture !== void 0 && s.push(i.assignTexture(e, "map", n.diffuseTexture)), e.emissive = new w(0, 0, 0), e.glossiness = n.glossinessFactor !== void 0 ? n.glossinessFactor : 1, e.specular = new w(1, 1, 1), Array.isArray(n.specularFactor) && e.specular.fromArray(n.specularFactor), n.specularGlossinessTexture !== void 0) {
      const r = n.specularGlossinessTexture;
      s.push(i.assignTexture(e, "glossinessMap", r)), s.push(i.assignTexture(e, "specularMap", r));
    }
    return Promise.all(s);
  }
  createMaterial(e) {
    const t = new z(e);
    return t.fog = !0, t.color = e.color, t.map = e.map === void 0 ? null : e.map, t.lightMap = null, t.lightMapIntensity = 1, t.aoMap = e.aoMap === void 0 ? null : e.aoMap, t.aoMapIntensity = 1, t.emissive = e.emissive, t.emissiveIntensity = 1, t.emissiveMap = e.emissiveMap === void 0 ? null : e.emissiveMap, t.bumpMap = e.bumpMap === void 0 ? null : e.bumpMap, t.bumpScale = 1, t.normalMap = e.normalMap === void 0 ? null : e.normalMap, t.normalMapType = $e, e.normalScale && (t.normalScale = e.normalScale), t.displacementMap = null, t.displacementScale = 1, t.displacementBias = 0, t.specularMap = e.specularMap === void 0 ? null : e.specularMap, t.specular = e.specular, t.glossinessMap = e.glossinessMap === void 0 ? null : e.glossinessMap, t.glossiness = e.glossiness, t.alphaMap = null, t.envMap = e.envMap === void 0 ? null : e.envMap, t.envMapIntensity = 1, t.refractionRatio = 0.98, t;
  }
}
class At {
  constructor() {
    this.name = T.KHR_MESH_QUANTIZATION;
  }
}
class P extends rt {
  constructor(e, t, i, n) {
    super(e, t, i, n);
  }
  copySampleValue_(e) {
    const t = this.resultBuffer, i = this.sampleValues, n = this.valueSize, s = e * n * 3 + n;
    for (let r = 0; r !== n; r++)
      t[r] = i[s + r];
    return t;
  }
}
P.prototype.beforeStart_ = P.prototype.copySampleValue_;
P.prototype.afterEnd_ = P.prototype.copySampleValue_;
P.prototype.interpolate_ = function(u, e, t, i) {
  const n = this.resultBuffer, s = this.sampleValues, r = this.valueSize, a = r * 2, o = r * 3, c = i - e, l = (t - e) / c, f = l * l, d = f * l, p = u * o, M = p - o, m = -2 * d + 3 * f, g = d - f, h = 1 - m, x = g - f + l;
  for (let E = 0; E !== r; E++) {
    const L = s[M + E + r], N = s[M + E + a] * c, A = s[p + E + r], S = s[p + E] * c;
    n[E] = h * L + x * N + m * A + g * S;
  }
  return n;
};
const y = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
}, k = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
}, te = {
  9728: Fe,
  9729: de,
  9984: Oe,
  9985: Ie,
  9986: Ne,
  9987: fe
}, ne = {
  33071: Pe,
  33648: Ce,
  10497: X
}, se = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
}, q = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv2",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
}, b = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
}, yt = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: pe,
  STEP: Ye
}, V = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function ie(u, e) {
  return typeof u != "string" || u === "" ? "" : (/^https?:\/\//i.test(e) && /^\//.test(u) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(u) || /^data:.*,.*$/i.test(u) || /^blob:.*$/i.test(u) ? u : e + u);
}
function Lt(u) {
  return u.DefaultMaterial === void 0 && (u.DefaultMaterial = new Y({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: it
  })), u.DefaultMaterial;
}
function G(u, e, t) {
  for (const i in t.extensions)
    u[i] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[i] = t.extensions[i]);
}
function I(u, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(u.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function _t(u, e, t) {
  let i = !1, n = !1;
  for (let a = 0, o = e.length; a < o; a++) {
    const c = e[a];
    if (c.POSITION !== void 0 && (i = !0), c.NORMAL !== void 0 && (n = !0), i && n) break;
  }
  if (!i && !n) return Promise.resolve(u);
  const s = [], r = [];
  for (let a = 0, o = e.length; a < o; a++) {
    const c = e[a];
    if (i) {
      const l = c.POSITION !== void 0 ? t.getDependency("accessor", c.POSITION) : u.attributes.position;
      s.push(l);
    }
    if (n) {
      const l = c.NORMAL !== void 0 ? t.getDependency("accessor", c.NORMAL) : u.attributes.normal;
      r.push(l);
    }
  }
  return Promise.all([
    Promise.all(s),
    Promise.all(r)
  ]).then(function(a) {
    const o = a[0], c = a[1];
    return i && (u.morphAttributes.position = o), n && (u.morphAttributes.normal = c), u.morphTargetsRelative = !0, u;
  });
}
function bt(u, e) {
  if (u.updateMorphTargets(), e.weights !== void 0)
    for (let t = 0, i = e.weights.length; t < i; t++)
      u.morphTargetInfluences[t] = e.weights[t];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const t = e.extras.targetNames;
    if (u.morphTargetInfluences.length === t.length) {
      u.morphTargetDictionary = {};
      for (let i = 0, n = t.length; i < n; i++)
        u.morphTargetDictionary[t[i]] = i;
    } else
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function wt(u) {
  const e = u.extensions && u.extensions[T.KHR_DRACO_MESH_COMPRESSION];
  let t;
  return e ? t = "draco:" + e.bufferView + ":" + e.indices + ":" + re(e.attributes) : t = u.indices + ":" + re(u.attributes) + ":" + u.mode, t;
}
function re(u) {
  let e = "";
  const t = Object.keys(u).sort();
  for (let i = 0, n = t.length; i < n; i++)
    e += t[i] + ":" + u[t[i]] + ";";
  return e;
}
function W(u) {
  switch (u) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
class Nt {
  constructor(e = {}, t = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new ft(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.textureCache = {}, this.nodeNamesUsed = {}, typeof createImageBitmap < "u" && /Firefox/.test(navigator.userAgent) === !1 ? this.textureLoader = new ye(this.options.manager) : this.textureLoader = new Le(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new ce(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, t) {
    const i = this, n = this.json, s = this.extensions;
    this.cache.removeAll(), this._invokeAll(function(r) {
      return r._markDefs && r._markDefs();
    }), Promise.all(this._invokeAll(function(r) {
      return r.beforeRoot && r.beforeRoot();
    })).then(function() {
      return Promise.all([
        i.getDependencies("scene"),
        i.getDependencies("animation"),
        i.getDependencies("camera")
      ]);
    }).then(function(r) {
      const a = {
        scene: r[0][n.scene || 0],
        scenes: r[0],
        animations: r[1],
        cameras: r[2],
        asset: n.asset,
        parser: i,
        userData: {}
      };
      G(s, a, n), I(a, n), Promise.all(i._invokeAll(function(o) {
        return o.afterRoot && o.afterRoot(a);
      })).then(function() {
        e(a);
      });
    }).catch(t);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   */
  _markDefs() {
    const e = this.json.nodes || [], t = this.json.skins || [], i = this.json.meshes || [];
    for (let n = 0, s = t.length; n < s; n++) {
      const r = t[n].joints;
      for (let a = 0, o = r.length; a < o; a++)
        e[r[a]].isBone = !0;
    }
    for (let n = 0, s = e.length; n < s; n++) {
      const r = e[n];
      r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (i[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   */
  _addNodeRef(e, t) {
    t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
  }
  /** Returns a reference to a shared resource, cloning it if necessary. */
  _getNodeRef(e, t, i) {
    if (e.refs[t] <= 1) return i;
    const n = i.clone();
    return n.name += "_instance_" + e.uses[t]++, n;
  }
  _invokeOne(e) {
    const t = Object.values(this.plugins);
    t.push(this);
    for (let i = 0; i < t.length; i++) {
      const n = e(t[i]);
      if (n) return n;
    }
    return null;
  }
  _invokeAll(e) {
    const t = Object.values(this.plugins);
    t.unshift(this);
    const i = [];
    for (let n = 0; n < t.length; n++) {
      const s = e(t[n]);
      s && i.push(s);
    }
    return i;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(e, t) {
    const i = e + ":" + t;
    let n = this.cache.get(i);
    if (!n) {
      switch (e) {
        case "scene":
          n = this.loadScene(t);
          break;
        case "node":
          n = this.loadNode(t);
          break;
        case "mesh":
          n = this._invokeOne(function(s) {
            return s.loadMesh && s.loadMesh(t);
          });
          break;
        case "accessor":
          n = this.loadAccessor(t);
          break;
        case "bufferView":
          n = this._invokeOne(function(s) {
            return s.loadBufferView && s.loadBufferView(t);
          });
          break;
        case "buffer":
          n = this.loadBuffer(t);
          break;
        case "material":
          n = this._invokeOne(function(s) {
            return s.loadMaterial && s.loadMaterial(t);
          });
          break;
        case "texture":
          n = this._invokeOne(function(s) {
            return s.loadTexture && s.loadTexture(t);
          });
          break;
        case "skin":
          n = this.loadSkin(t);
          break;
        case "animation":
          n = this.loadAnimation(t);
          break;
        case "camera":
          n = this.loadCamera(t);
          break;
        default:
          throw new Error("Unknown type: " + e);
      }
      this.cache.add(i, n);
    }
    return n;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(e) {
    let t = this.cache.get(e);
    if (!t) {
      const i = this, n = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      t = Promise.all(n.map(function(s, r) {
        return i.getDependency(e, r);
      })), this.cache.add(e, t);
    }
    return t;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(e) {
    const t = this.json.buffers[e], i = this.fileLoader;
    if (t.type && t.type !== "arraybuffer")
      throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
    if (t.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[T.KHR_BINARY_GLTF].body);
    const n = this.options;
    return new Promise(function(s, r) {
      i.load(ie(t.uri, n.path), s, void 0, function() {
        r(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(e) {
    const t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then(function(i) {
      const n = t.byteLength || 0, s = t.byteOffset || 0;
      return i.slice(s, s + n);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(e) {
    const t = this, i = this.json, n = this.json.accessors[e];
    if (n.bufferView === void 0 && n.sparse === void 0)
      return Promise.resolve(null);
    const s = [];
    return n.bufferView !== void 0 ? s.push(this.getDependency("bufferView", n.bufferView)) : s.push(null), n.sparse !== void 0 && (s.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), s.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(s).then(function(r) {
      const a = r[0], o = se[n.type], c = k[n.componentType], l = c.BYTES_PER_ELEMENT, f = l * o, d = n.byteOffset || 0, p = n.bufferView !== void 0 ? i.bufferViews[n.bufferView].byteStride : void 0, M = n.normalized === !0;
      let m, g;
      if (p && p !== f) {
        const h = Math.floor(d / p), x = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + h + ":" + n.count;
        let E = t.cache.get(x);
        E || (m = new c(a, h * p, n.count * p / l), E = new _e(m, p / l), t.cache.add(x, E)), g = new be(E, o, d % p / l, M);
      } else
        a === null ? m = new c(n.count * o) : m = new c(a, d, n.count * o), g = new J(m, o, M);
      if (n.sparse !== void 0) {
        const h = se.SCALAR, x = k[n.sparse.indices.componentType], E = n.sparse.indices.byteOffset || 0, L = n.sparse.values.byteOffset || 0, N = new x(r[1], E, n.sparse.count * h), A = new c(r[2], L, n.sparse.count * o);
        a !== null && (g = new J(g.array.slice(), g.itemSize, g.normalized));
        for (let S = 0, O = N.length; S < O; S++) {
          const F = N[S];
          if (g.setX(F, A[S * o]), o >= 2 && g.setY(F, A[S * o + 1]), o >= 3 && g.setZ(F, A[S * o + 2]), o >= 4 && g.setW(F, A[S * o + 3]), o >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
      }
      return g;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   * @param {number} textureIndex
   * @return {Promise<THREE.Texture>}
   */
  loadTexture(e) {
    const t = this.json, i = this.options, n = t.textures[e], s = t.images[n.source];
    let r = this.textureLoader;
    if (s.uri) {
      const a = i.manager.getHandler(s.uri);
      a !== null && (r = a);
    }
    return this.loadTextureImage(e, s, r);
  }
  loadTextureImage(e, t, i) {
    const n = this, s = this.json, r = this.options, a = s.textures[e], o = (t.uri || t.bufferView) + ":" + a.sampler;
    if (this.textureCache[o])
      return this.textureCache[o];
    const c = self.URL || self.webkitURL;
    let l = t.uri || "", f = !1, d = !0;
    const p = l.search(/\.jpe?g($|\?)/i) > 0 || l.search(/^data\:image\/jpeg/) === 0;
    if ((t.mimeType === "image/jpeg" || p) && (d = !1), t.bufferView !== void 0)
      l = n.getDependency("bufferView", t.bufferView).then(function(m) {
        if (t.mimeType === "image/png") {
          const h = new DataView(m, 25, 1).getUint8(0, !1);
          d = h === 6 || h === 4 || h === 3;
        }
        f = !0;
        const g = new Blob([m], { type: t.mimeType });
        return l = c.createObjectURL(g), l;
      });
    else if (t.uri === void 0)
      throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
    const M = Promise.resolve(l).then(function(m) {
      return new Promise(function(g, h) {
        let x = g;
        i.isImageBitmapLoader === !0 && (x = function(E) {
          const L = new et(E);
          L.needsUpdate = !0, g(L);
        }), i.load(ie(m, r.path), x, void 0, h);
      });
    }).then(function(m) {
      f === !0 && c.revokeObjectURL(l), m.flipY = !1, a.name && (m.name = a.name), d || (m.format = we);
      const h = (s.samplers || {})[a.sampler] || {};
      return m.magFilter = te[h.magFilter] || de, m.minFilter = te[h.minFilter] || fe, m.wrapS = ne[h.wrapS] || X, m.wrapT = ne[h.wrapT] || X, n.associations.set(m, {
        type: "textures",
        index: e
      }), m;
    }).catch(function() {
      return console.error("THREE.GLTFLoader: Couldn't load texture", l), null;
    });
    return this.textureCache[o] = M, M;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @return {Promise}
   */
  assignTexture(e, t, i) {
    const n = this;
    return this.getDependency("texture", i.index).then(function(s) {
      if (i.texCoord !== void 0 && i.texCoord != 0 && !(t === "aoMap" && i.texCoord == 1) && console.warn("THREE.GLTFLoader: Custom UV set " + i.texCoord + " for texture " + t + " not yet supported."), n.extensions[T.KHR_TEXTURE_TRANSFORM]) {
        const r = i.extensions !== void 0 ? i.extensions[T.KHR_TEXTURE_TRANSFORM] : void 0;
        if (r) {
          const a = n.associations.get(s);
          s = n.extensions[T.KHR_TEXTURE_TRANSFORM].extendTexture(s, r), n.associations.set(s, a);
        }
      }
      e[t] = s;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   * @param  {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(e) {
    const t = e.geometry;
    let i = e.material;
    const n = t.attributes.tangent !== void 0, s = t.attributes.color !== void 0, r = t.attributes.normal === void 0, a = Object.keys(t.morphAttributes).length > 0, o = a && t.morphAttributes.normal !== void 0;
    if (e.isPoints) {
      const c = "PointsMaterial:" + i.uuid;
      let l = this.cache.get(c);
      l || (l = new Ue(), Z.prototype.copy.call(l, i), l.color.copy(i.color), l.map = i.map, l.sizeAttenuation = !1, this.cache.add(c, l)), i = l;
    } else if (e.isLine) {
      const c = "LineBasicMaterial:" + i.uuid;
      let l = this.cache.get(c);
      l || (l = new Ge(), Z.prototype.copy.call(l, i), l.color.copy(i.color), this.cache.add(c, l)), i = l;
    }
    if (n || s || r || a) {
      let c = "ClonedMaterial:" + i.uuid + ":";
      i.isGLTFSpecularGlossinessMaterial && (c += "specular-glossiness:"), n && (c += "vertex-tangents:"), s && (c += "vertex-colors:"), r && (c += "flat-shading:"), a && (c += "morph-targets:"), o && (c += "morph-normals:");
      let l = this.cache.get(c);
      l || (l = i.clone(), s && (l.vertexColors = !0), r && (l.flatShading = !0), a && (l.morphTargets = !0), o && (l.morphNormals = !0), n && (l.vertexTangents = !0, l.normalScale && (l.normalScale.y *= -1), l.clearcoatNormalScale && (l.clearcoatNormalScale.y *= -1)), this.cache.add(c, l), this.associations.set(l, this.associations.get(i))), i = l;
    }
    i.aoMap && t.attributes.uv2 === void 0 && t.attributes.uv !== void 0 && t.setAttribute("uv2", t.attributes.uv), e.material = i;
  }
  getMaterialType() {
    return Y;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(e) {
    const t = this, i = this.json, n = this.extensions, s = i.materials[e];
    let r;
    const a = {}, o = s.extensions || {}, c = [];
    if (o[T.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS]) {
      const f = n[T.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS];
      r = f.getMaterialType(), c.push(f.extendParams(a, s, t));
    } else if (o[T.KHR_MATERIALS_UNLIT]) {
      const f = n[T.KHR_MATERIALS_UNLIT];
      r = f.getMaterialType(), c.push(f.extendParams(a, s, t));
    } else {
      const f = s.pbrMetallicRoughness || {};
      if (a.color = new w(1, 1, 1), a.opacity = 1, Array.isArray(f.baseColorFactor)) {
        const d = f.baseColorFactor;
        a.color.fromArray(d), a.opacity = d[3];
      }
      f.baseColorTexture !== void 0 && c.push(t.assignTexture(a, "map", f.baseColorTexture)), a.metalness = f.metallicFactor !== void 0 ? f.metallicFactor : 1, a.roughness = f.roughnessFactor !== void 0 ? f.roughnessFactor : 1, f.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(a, "metalnessMap", f.metallicRoughnessTexture)), c.push(t.assignTexture(a, "roughnessMap", f.metallicRoughnessTexture))), r = this._invokeOne(function(d) {
        return d.getMaterialType && d.getMaterialType(e);
      }), c.push(Promise.all(this._invokeAll(function(d) {
        return d.extendMaterialParams && d.extendMaterialParams(e, a);
      })));
    }
    s.doubleSided === !0 && (a.side = ve);
    const l = s.alphaMode || V.OPAQUE;
    return l === V.BLEND ? (a.transparent = !0, a.depthWrite = !1) : (a.transparent = !1, l === V.MASK && (a.alphaTest = s.alphaCutoff !== void 0 ? s.alphaCutoff : 0.5)), s.normalTexture !== void 0 && r !== v && (c.push(t.assignTexture(a, "normalMap", s.normalTexture)), a.normalScale = new ue(1, -1), s.normalTexture.scale !== void 0 && a.normalScale.set(s.normalTexture.scale, -s.normalTexture.scale)), s.occlusionTexture !== void 0 && r !== v && (c.push(t.assignTexture(a, "aoMap", s.occlusionTexture)), s.occlusionTexture.strength !== void 0 && (a.aoMapIntensity = s.occlusionTexture.strength)), s.emissiveFactor !== void 0 && r !== v && (a.emissive = new w().fromArray(s.emissiveFactor)), s.emissiveTexture !== void 0 && r !== v && c.push(t.assignTexture(a, "emissiveMap", s.emissiveTexture)), Promise.all(c).then(function() {
      let f;
      return r === z ? f = n[T.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].createMaterial(a) : f = new r(a), s.name && (f.name = s.name), f.map && (f.map.encoding = $), f.emissiveMap && (f.emissiveMap.encoding = $), I(f, s), t.associations.set(f, { type: "materials", index: e }), s.extensions && G(n, f, s), f;
    });
  }
  /** When Object3D instances are targeted by animation, they need unique names. */
  createUniqueName(e) {
    const t = He.sanitizeNodeName(e || "");
    let i = t;
    for (let n = 1; this.nodeNamesUsed[i]; ++n)
      i = t + "_" + n;
    return this.nodeNamesUsed[i] = !0, i;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(e) {
    const t = this, i = this.extensions, n = this.primitiveCache;
    function s(a) {
      return i[T.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a, t).then(function(o) {
        return oe(o, a, t);
      });
    }
    const r = [];
    for (let a = 0, o = e.length; a < o; a++) {
      const c = e[a], l = wt(c), f = n[l];
      if (f)
        r.push(f.promise);
      else {
        let d;
        c.extensions && c.extensions[T.KHR_DRACO_MESH_COMPRESSION] ? d = s(c) : d = oe(new ke(), c, t), n[l] = { primitive: c, promise: d }, r.push(d);
      }
    }
    return Promise.all(r);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh>}
   */
  loadMesh(e) {
    const t = this, i = this.json, n = this.extensions, s = i.meshes[e], r = s.primitives, a = [];
    for (let o = 0, c = r.length; o < c; o++) {
      const l = r[o].material === void 0 ? Lt(this.cache) : this.getDependency("material", r[o].material);
      a.push(l);
    }
    return a.push(t.loadGeometries(r)), Promise.all(a).then(function(o) {
      const c = o.slice(0, o.length - 1), l = o[o.length - 1], f = [];
      for (let p = 0, M = l.length; p < M; p++) {
        const m = l[p], g = r[p];
        let h;
        const x = c[p];
        if (g.mode === y.TRIANGLES || g.mode === y.TRIANGLE_STRIP || g.mode === y.TRIANGLE_FAN || g.mode === void 0)
          h = s.isSkinnedMesh === !0 ? new De(m, x) : new Be(m, x), h.isSkinnedMesh === !0 && !h.geometry.attributes.skinWeight.normalized && h.normalizeSkinWeights(), g.mode === y.TRIANGLE_STRIP ? h.geometry = ae(h.geometry, lt) : g.mode === y.TRIANGLE_FAN && (h.geometry = ae(h.geometry, me));
        else if (g.mode === y.LINES)
          h = new je(m, x);
        else if (g.mode === y.LINE_STRIP)
          h = new Ke(m, x);
        else if (g.mode === y.LINE_LOOP)
          h = new Ve(m, x);
        else if (g.mode === y.POINTS)
          h = new Xe(m, x);
        else
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + g.mode);
        Object.keys(h.geometry.morphAttributes).length > 0 && bt(h, s), h.name = t.createUniqueName(s.name || "mesh_" + e), I(h, s), g.extensions && G(n, h, g), t.assignFinalMaterial(h), f.push(h);
      }
      if (f.length === 1)
        return f[0];
      const d = new K();
      for (let p = 0, M = f.length; p < M; p++)
        d.add(f[p]);
      return d;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   * @param {number} cameraIndex
   * @return {Promise<THREE.Camera>}
   */
  loadCamera(e) {
    let t;
    const i = this.json.cameras[e], n = i[i.type];
    if (!n) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return i.type === "perspective" ? t = new ze(qe.radToDeg(n.yfov), n.aspectRatio || 1, n.znear || 1, n.zfar || 2e6) : i.type === "orthographic" && (t = new We(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), i.name && (t.name = this.createUniqueName(i.name)), I(t, i), Promise.resolve(t);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   * @param {number} skinIndex
   * @return {Promise<Object>}
   */
  loadSkin(e) {
    const t = this.json.skins[e], i = { joints: t.joints };
    return t.inverseBindMatrices === void 0 ? Promise.resolve(i) : this.getDependency("accessor", t.inverseBindMatrices).then(function(n) {
      return i.inverseBindMatrices = n, i;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(e) {
    const i = this.json.animations[e], n = [], s = [], r = [], a = [], o = [];
    for (let c = 0, l = i.channels.length; c < l; c++) {
      const f = i.channels[c], d = i.samplers[f.sampler], p = f.target, M = p.node !== void 0 ? p.node : p.id, m = i.parameters !== void 0 ? i.parameters[d.input] : d.input, g = i.parameters !== void 0 ? i.parameters[d.output] : d.output;
      n.push(this.getDependency("node", M)), s.push(this.getDependency("accessor", m)), r.push(this.getDependency("accessor", g)), a.push(d), o.push(p);
    }
    return Promise.all([
      Promise.all(n),
      Promise.all(s),
      Promise.all(r),
      Promise.all(a),
      Promise.all(o)
    ]).then(function(c) {
      const l = c[0], f = c[1], d = c[2], p = c[3], M = c[4], m = [];
      for (let h = 0, x = l.length; h < x; h++) {
        const E = l[h], L = f[h], N = d[h], A = p[h], S = M[h];
        if (E === void 0) continue;
        E.updateMatrix(), E.matrixAutoUpdate = !0;
        let O;
        switch (b[S.path]) {
          case b.weights:
            O = st;
            break;
          case b.rotation:
            O = nt;
            break;
          case b.position:
          case b.scale:
          default:
            O = tt;
            break;
        }
        const F = E.name ? E.name : E.uuid, Me = A.interpolation !== void 0 ? yt[A.interpolation] : pe, D = [];
        b[S.path] === b.weights ? E.traverse(function(R) {
          R.isMesh === !0 && R.morphTargetInfluences && D.push(R.name ? R.name : R.uuid);
        }) : D.push(F);
        let C = N.array;
        if (N.normalized) {
          const R = W(C.constructor), B = new Float32Array(C.length);
          for (let _ = 0, Q = C.length; _ < Q; _++)
            B[_] = C[_] * R;
          C = B;
        }
        for (let R = 0, B = D.length; R < B; R++) {
          const _ = new O(
            D[R] + "." + b[S.path],
            L.array,
            C,
            Me
          );
          A.interpolation === "CUBICSPLINE" && (_.createInterpolant = function(Ee) {
            return new P(this.times, this.values, this.getValueSize() / 3, Ee);
          }, _.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0), m.push(_);
        }
      }
      const g = i.name ? i.name : "animation_" + e;
      return new Qe(g, void 0, m);
    });
  }
  createNodeMesh(e) {
    const t = this.json, i = this, n = t.nodes[e];
    return n.mesh === void 0 ? null : i.getDependency("mesh", n.mesh).then(function(s) {
      const r = i._getNodeRef(i.meshCache, n.mesh, s);
      return n.weights !== void 0 && r.traverse(function(a) {
        if (a.isMesh)
          for (let o = 0, c = n.weights.length; o < c; o++)
            a.morphTargetInfluences[o] = n.weights[o];
      }), r;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(e) {
    const t = this.json, i = this.extensions, n = this, s = t.nodes[e], r = s.name ? n.createUniqueName(s.name) : "";
    return function() {
      const a = [], o = n._invokeOne(function(c) {
        return c.createNodeMesh && c.createNodeMesh(e);
      });
      return o && a.push(o), s.camera !== void 0 && a.push(n.getDependency("camera", s.camera).then(function(c) {
        return n._getNodeRef(n.cameraCache, s.camera, c);
      })), n._invokeAll(function(c) {
        return c.createNodeAttachment && c.createNodeAttachment(e);
      }).forEach(function(c) {
        a.push(c);
      }), Promise.all(a);
    }().then(function(a) {
      let o;
      if (s.isBone === !0 ? o = new Je() : a.length > 1 ? o = new K() : a.length === 1 ? o = a[0] : o = new Ze(), o !== a[0])
        for (let c = 0, l = a.length; c < l; c++)
          o.add(a[c]);
      if (s.name && (o.userData.name = s.name, o.name = r), I(o, s), s.extensions && G(i, o, s), s.matrix !== void 0) {
        const c = new he();
        c.fromArray(s.matrix), o.applyMatrix4(c);
      } else
        s.translation !== void 0 && o.position.fromArray(s.translation), s.rotation !== void 0 && o.quaternion.fromArray(s.rotation), s.scale !== void 0 && o.scale.fromArray(s.scale);
      return n.associations.set(o, { type: "nodes", index: e }), o;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(e) {
    const t = this.json, i = this.extensions, n = this.json.scenes[e], s = this, r = new K();
    n.name && (r.name = s.createUniqueName(n.name)), I(r, n), n.extensions && G(i, r, n);
    const a = n.nodes || [], o = [];
    for (let c = 0, l = a.length; c < l; c++)
      o.push(Te(a[c], r, t, s));
    return Promise.all(o).then(function() {
      return r;
    });
  }
}
function Te(u, e, t, i) {
  const n = t.nodes[u];
  return i.getDependency("node", u).then(function(s) {
    if (n.skin === void 0) return s;
    let r;
    return i.getDependency("skin", n.skin).then(function(a) {
      r = a;
      const o = [];
      for (let c = 0, l = r.joints.length; c < l; c++)
        o.push(i.getDependency("node", r.joints[c]));
      return Promise.all(o);
    }).then(function(a) {
      return s.traverse(function(o) {
        if (!o.isMesh) return;
        const c = [], l = [];
        for (let f = 0, d = a.length; f < d; f++) {
          const p = a[f];
          if (p) {
            c.push(p);
            const M = new he();
            r.inverseBindMatrices !== void 0 && M.fromArray(r.inverseBindMatrices.array, f * 16), l.push(M);
          } else
            console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', r.joints[f]);
        }
        o.bind(new ot(c, l), o.matrixWorld);
      }), s;
    });
  }).then(function(s) {
    e.add(s);
    const r = [];
    if (n.children) {
      const a = n.children;
      for (let o = 0, c = a.length; o < c; o++) {
        const l = a[o];
        r.push(Te(l, s, t, i));
      }
    }
    return Promise.all(r);
  });
}
function It(u, e, t) {
  const i = e.attributes, n = new at();
  if (i.POSITION !== void 0) {
    const a = t.json.accessors[i.POSITION], o = a.min, c = a.max;
    if (o !== void 0 && c !== void 0) {
      if (n.set(
        new j(o[0], o[1], o[2]),
        new j(c[0], c[1], c[2])
      ), a.normalized) {
        const l = W(k[a.componentType]);
        n.min.multiplyScalar(l), n.max.multiplyScalar(l);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else
    return;
  const s = e.targets;
  if (s !== void 0) {
    const a = new j(), o = new j();
    for (let c = 0, l = s.length; c < l; c++) {
      const f = s[c];
      if (f.POSITION !== void 0) {
        const d = t.json.accessors[f.POSITION], p = d.min, M = d.max;
        if (p !== void 0 && M !== void 0) {
          if (o.setX(Math.max(Math.abs(p[0]), Math.abs(M[0]))), o.setY(Math.max(Math.abs(p[1]), Math.abs(M[1]))), o.setZ(Math.max(Math.abs(p[2]), Math.abs(M[2]))), d.normalized) {
            const m = W(k[d.componentType]);
            o.multiplyScalar(m);
          }
          a.max(o);
        } else
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    n.expandByVector(a);
  }
  u.boundingBox = n;
  const r = new ct();
  n.getCenter(r.center), r.radius = n.min.distanceTo(n.max) / 2, u.boundingSphere = r;
}
function oe(u, e, t) {
  const i = e.attributes, n = [];
  function s(r, a) {
    return t.getDependency("accessor", r).then(function(o) {
      u.setAttribute(a, o);
    });
  }
  for (const r in i) {
    const a = q[r] || r.toLowerCase();
    a in u.attributes || n.push(s(i[r], a));
  }
  if (e.indices !== void 0 && !u.index) {
    const r = t.getDependency("accessor", e.indices).then(function(a) {
      u.setIndex(a);
    });
    n.push(r);
  }
  return I(u, e), It(u, e, t), Promise.all(n).then(function() {
    return e.targets !== void 0 ? _t(u, e.targets, t) : u;
  });
}
function ae(u, e) {
  let t = u.getIndex();
  if (t === null) {
    const r = [], a = u.getAttribute("position");
    if (a !== void 0) {
      for (let o = 0; o < a.count; o++)
        r.push(o);
      u.setIndex(r), t = u.getIndex();
    } else
      return console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), u;
  }
  const i = t.count - 2, n = [];
  if (e === me)
    for (let r = 1; r <= i; r++)
      n.push(t.getX(0)), n.push(t.getX(r)), n.push(t.getX(r + 1));
  else
    for (let r = 0; r < i; r++)
      r % 2 === 0 ? (n.push(t.getX(r)), n.push(t.getX(r + 1)), n.push(t.getX(r + 2))) : (n.push(t.getX(r + 2)), n.push(t.getX(r + 1)), n.push(t.getX(r)));
  n.length / 3 !== i && console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
  const s = u.clone();
  return s.setIndex(n), s;
}
function Ft({ fetchOptions: u, loader: e } = {}) {
  const t = e || new ut();
  return async function(n) {
    const s = u === void 0 ? await fetch(n) : await fetch(n, u);
    if (!s.ok) throw new Error(`HTTP ${s.status} for ${n}`);
    const r = await s.arrayBuffer(), a = n.slice(0, n.lastIndexOf("/") + 1);
    return new Promise((o, c) => {
      t.parse(r, a, (l) => o(l.scene), (l) => c(l instanceof Error ? l : new Error(String(l && l.message || l))));
    });
  };
}
export {
  Ft as createGltfModelLoader
};
