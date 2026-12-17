export interface CameraModel {
  id: string;
  name: string;
  pricePerDay: string;
  description: string;
  specs?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  models: CameraModel[];
}

export const cameraBrands: Brand[] = [
  {
    id: "canon1",
    name: "CANON EOS M50 ii",
    logo: "https://media.raihsuite.com/RS0009/web/products/camera2.jpeg",
    description: "Professional cinema and DSLR cameras",
    models: [
      {
        id: "canon-eos-r5",
        name: "Canon EOS R5",
        pricePerDay: "$95",
        description: "Professional mirrorless camera with 45MP sensor",
        specs: ["45MP Full-Frame", "8K Video", "Dual CFexpress Cards"]
      },
      {
        id: "canon-eos-r3",
        name: "Canon EOS R3",
        pricePerDay: "$85",
        description: "High-speed mirrorless for sports and action",
        specs: ["24MP Full-Frame", "30fps Continuous", "AI AF System"]
      },
      {
        id: "canon-c300-mk3",
        name: "Canon Cinema EOS C300 Mark III",
        pricePerDay: "$120",
        description: "Professional cinema camera for film production",
        specs: ["DCI 4K", "Dual Pixel AF", "RF Lens Mount"]
      },
      {
        id: "canon-eos-rebel",
        name: "Canon EOS Rebel T8i",
        pricePerDay: "$45",
        description: "Versatile DSLR perfect for beginners and enthusiasts",
        specs: ["24MP APS-C", "4K Video", "Articulating LCD"]
      }
    ]
  },
  {
    id: "CANON2",
    name: "CANON EOS 90D",
    logo: "https://media.raihsuite.com/RS0009/web/products/CANON EOS 90D-1 .jpeg    ",
    description: "Innovation in optical and digital imaging",
    models: [
      {
        id: "nikon-z9",
        name: "Nikon Z9",
        pricePerDay: "$110",
        description: "Flagship mirrorless for professionals",
        specs: ["45.7MP Full-Frame", "8K Video", "Advanced AF"]
      },
      {
        id: "nikon-z5",
        name: "Nikon Z5",
        pricePerDay: "$75",
        description: "Full-frame mirrorless with exceptional image quality",
        specs: ["24.3MP Full-Frame", "4K Video", "5-Stop VR"]
      },
      {
        id: "nikon-z8",
        name: "Nikon Z8",
        pricePerDay: "$105",
        description: "Professional-grade mirrorless camera",
        specs: ["45.7MP Full-Frame", "8K Video", "Weather Sealed"]
      }
    ]
  },
  {
    id: "CANON3",
    name: "CANON EOS R",
    logo: "https://media.raihsuite.com/RS0009/web/products/CANON EOS R-1.jpeg",
    description: "Innovation in optical and digital imaging",
    models: [
      {
        id: "nikon-z9",
        name: "Nikon Z9",
        pricePerDay: "$110",
        description: "Flagship mirrorless for professionals",
        specs: ["45.7MP Full-Frame", "8K Video", "Advanced AF"]
      },
      {
        id: "nikon-z5",
        name: "Nikon Z5",
        pricePerDay: "$75",
        description: "Full-frame mirrorless with exceptional image quality",
        specs: ["24.3MP Full-Frame", "4K Video", "5-Stop VR"]
      },
      {
        id: "nikon-z8",
        name: "Nikon Z8",
        pricePerDay: "$105",
        description: "Professional-grade mirrorless camera",
        specs: ["45.7MP Full-Frame", "8K Video", "Weather Sealed"]
      }
    ]
  },
  {
    id: "CANON",
    name: "CANON EOS R6 ii",
    logo: "https://media.raihsuite.com/RS0009/web/products/CANON EOS R6 ii-1.jpeg    ",
    description: "Innovation in optical and digital imaging",
    models: [
      {
        id: "nikon-z9",
        name: "Nikon Z9",
        pricePerDay: "$110",
        description: "Flagship mirrorless for professionals",
        specs: ["45.7MP Full-Frame", "8K Video", "Advanced AF"]
      },
      {
        id: "nikon-z5",
        name: "Nikon Z5",
        pricePerDay: "$75",
        description: "Full-frame mirrorless with exceptional image quality",
        specs: ["24.3MP Full-Frame", "4K Video", "5-Stop VR"]
      },
      {
        id: "nikon-z8",
        name: "Nikon Z8",
        pricePerDay: "$105",
        description: "Professional-grade mirrorless camera",
        specs: ["45.7MP Full-Frame", "8K Video", "Weather Sealed"]
      }
    ]
  },
  {
    id: "CANON4",
    name: "CANON EOS R7",
    logo: "https://media.raihsuite.com/RS0009/web/products/CANON EOS R7-1 .jpeg",
    description: "Innovation in optical and digital imaging",
    models: [
      {
        id: "nikon-z9",
        name: "Nikon Z9",
        pricePerDay: "$110",
        description: "Flagship mirrorless for professionals",
        specs: ["45.7MP Full-Frame", "8K Video", "Advanced AF"]
      },
      {
        id: "nikon-z5",
        name: "Nikon Z5",
        pricePerDay: "$75",
        description: "Full-frame mirrorless with exceptional image quality",
        specs: ["24.3MP Full-Frame", "4K Video", "5-Stop VR"]
      },
      {
        id: "nikon-z8",
        name: "Nikon Z8",
        pricePerDay: "$105",
        description: "Professional-grade mirrorless camera",
        specs: ["45.7MP Full-Frame", "8K Video", "Weather Sealed"]
      }
    ]
  },
  {
    id: "NIKON",
    name: "NIKON Z30",
    logo: "https://media.raihsuite.com/RS0009/web/products/NIKON Z30-1.jpeg    ",
    description: "Advanced imaging technology leaders",
    models: [
      {
        id: "sony-a7r5",
        name: "Sony Alpha A7R V",
        pricePerDay: "$100",
        description: "High-resolution mirrorless camera",
        specs: ["61MP Full-Frame", "8K Video", "Advanced AF System"]
      },
      {
        id: "sony-a7-IV",
        name: "Sony Alpha A7 IV",
        pricePerDay: "$85",
        description: "Versatile, all-around professional camera",
        specs: ["61MP Full-Frame", "4K 60p Video", "Real-time AF"]
      },
      {
        id: "sony-fx30",
        name: "Sony FX30",
        pricePerDay: "$80",
        description: "Compact cinema line camera with S35 imager",
        specs: ["21MP S35", "4K 120p", "E-mount Lenses"]
      }
    ]
  },
  {
    id: "SONY",
    name: "SONY A7 M3",
    logo: "https://media.raihsuite.com/RS0009/web/products/SONY A7 M3-1.jpeg    ",
    description: "Innovation in optical and digital imaging",
    models: [
      {
        id: "nikon-z9",
        name: "Nikon Z9",
        pricePerDay: "$110",
        description: "Flagship mirrorless for professionals",
        specs: ["45.7MP Full-Frame", "8K Video", "Advanced AF"]
      },
      {
        id: "nikon-z5",
        name: "Nikon Z5",
        pricePerDay: "$75",
        description: "Full-frame mirrorless with exceptional image quality",
        specs: ["24.3MP Full-Frame", "4K Video", "5-Stop VR"]
      },
      {
        id: "nikon-z8",
        name: "Nikon Z8",
        pricePerDay: "$105",
        description: "Professional-grade mirrorless camera",
        specs: ["45.7MP Full-Frame", "8K Video", "Weather Sealed"]
      }
    ]
  },
  {
    id: "SONY A7 M4",
    name: "SONY A7 M4",
    logo: "https://media.raihsuite.com/RS0009/web/products/SONY A7 M4-1.jpeg    ",
    description: "Innovative imaging solutions",
    models: [
      {
        id: "panasonic-s5x",
        name: "Panasonic S5X",
        pricePerDay: "$70",
        description: "Compact full-frame mirrorless camera",
        specs: ["24.2MP Full-Frame", "4K 60p", "In-body Stabilization"]
      },
      {
        id: "panasonic-lumix",
        name: "Panasonic LUMIX S1H",
        pricePerDay: "$90",
        description: "Professional video camera for filmmakers",
        specs: ["24.2MP Full-Frame", "6K Video", "Advanced AF"]
      }
    ]
  },
  {
    id: "SONY A6100",
    name: "SONY A6100",
    logo: "https://media.raihsuite.com/RS0009/web/products/SONY A6100-1 .jpeg    ",
    description: "Innovative imaging solutions",
    models: [
      {
        id: "SONY A6100",
        name: "SONY A6100",
        pricePerDay: "$70",
        description: "Compact full-frame mirrorless camera",
        specs: ["24.2MP Full-Frame", "4K 60p", "In-body Stabilization"]
      },
      {
        id: "panasonic-lumix",
        name: "Panasonic LUMIX S1H",
        pricePerDay: "$90",
        description: "Professional video camera for filmmakers",
        specs: ["24.2MP Full-Frame", "6K Video", "Advanced AF"]
      }
    ]
  },
  {
    id: "SONY A7 S3",
    name: "SONY A7 S3",
    logo: "https://media.raihsuite.com/RS0009/web/products/SONY A7 S3-1.jpeg    ",
    description: "Innovative imaging solutions",
    models: [
      {
        id: "panasonic-s5x",
        name: "Panasonic S5X",
        pricePerDay: "$70",
        description: "Compact full-frame mirrorless camera",
        specs: ["24.2MP Full-Frame", "4K 60p", "In-body Stabilization"]
      },
      {
        id: "panasonic-lumix",
        name: "Panasonic LUMIX S1H",
        pricePerDay: "$90",
        description: "Professional video camera for filmmakers",
        specs: ["24.2MP Full-Frame", "6K Video", "Advanced AF"]
      }
    ]
  },
  {
    id: "SONY FX30",
    name: "SONY FX30",
    logo: "https://media.raihsuite.com/RS0009/web/products/SONY FX30-1.jpeg",
    description: "Innovative imaging solutions",
    models: [
      {
        id: "panasonic-s5x",
        name: "Panasonic S5X",
        pricePerDay: "$70",
        description: "Compact full-frame mirrorless camera",
        specs: ["24.2MP Full-Frame", "4K 60p", "In-body Stabilization"]
      },
      {
        id: "panasonic-lumix",
        name: "Panasonic LUMIX S1H",
        pricePerDay: "$90",
        description: "Professional video camera for filmmakers",
        specs: ["24.2MP Full-Frame", "6K Video", "Advanced AF"]
      }
    ]
  },
];

export const lensBrands: Brand[] = [
  {
    id: "SONY GM 35mm FE 1.4",
    name: "SONY GM 35mm FE 1.4",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%20GM%2035mm%20FE%201.4%20.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
   {
    id: "SONY GM 50mm FE 1.4",
    name: "SONY GM 50mm FE 1.4",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%20GM%2050mm%20FE%201.4.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  }, {
    id: "SONY GM 85mm FE 1.4",
    name: "SONY GM 85mm FE 1.4",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%20GM%2085mm%20FE%201.4%20.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "SIGMA 24-70mm 2.8 DGDN II    ",
    name: "SIGMA 24-70mm 2.8 DGDN II",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SIGMA 24-70mm 2.8 DGDN II .jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "IGMA 35mm 1.4 DGDN    ",
    name: "SIGMA 35mm 1.4 DGDN",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SIGMA 35mm 1.4 DGDN.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "SIGMA 50mm1.4 DGDN    ",
    name: "SIGMA 50mm1.4 DGDN    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SIGMA 50mm1.4 DGDN.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "SIGMA 85mm 1.4 DGDN    ",
    name: "SIGMA 85mm 1.4 DGDN    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SIGMA 85mm 1.4 DGDN.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "SIGMA 50mm1.4 DGDN    ",
    name: "SIGMA 50mm1.4 DGDN    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SIGMA 85mm1.4 DGDN.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },

  {
    id: "SONY 50mm FE 1.8 OSS",
    name: "SONY 50mm FE 1.8 OSS",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%2050mm%20FE%201.8%20OSS.jpeg",
    description: "Professional Z mount lenses",
    models: [
      {
        id: "nikon-z-24-70",
        name: "Nikon NIKKOR Z 24-70mm f/2.8 S",
        pricePerDay: "$33",
        description: "Professional standard zoom",
        specs: ["Z Mount", "f/2.8 Constant", "Weather Sealed"]
      },
      {
        id: "nikon-z-35-1.8",
        name: "Nikon NIKKOR Z 35mm f/1.8 S",
        pricePerDay: "$24",
        description: "Prime lens for general photography",
        specs: ["Z Mount", "f/1.8 Aperture", "Compact Design"]
      }
    ]
  },
  {
    id: "SONY 55-210mm 4.5-6.3 OSS",
    name: "SONY 55-210mm 4.5-6.3 OSS",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%2055-210mm%204.5-6.3%20OSS.jpeg",
    description: "Advanced E mount lens system",
    models: [
      {
        id: "sony-fe-24-70",
        name: "Sony FE 24-70mm f/2.8 GM II",
        pricePerDay: "$38",
        description: "Professional standard zoom lens",
        specs: ["E Mount", "f/2.8 Constant", "XD Linear Motor AF"]
      },
      {
        id: "sony-fe-85-1.4",
        name: "Sony FE 85mm f/1.4 GM",
        pricePerDay: "$30",
        description: "Premium portrait prime lens",
        specs: ["E Mount", "f/1.4 Aperture", "GM Optical Design"]
      }
    ]
  },
  {
    id: "SONY 85mm FE 1.8",
    name: "SONY 85mm FE 1.8",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/SONY%2085mm%20FE%201.8.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },


  // =====

  {
    id: "CANON EF 24-70mm 2.8 USM.jpeg",
    name: "CANON EF 24/70mm 2.8 USM",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON EF 24-70mm 2.8 USM.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    
    ]
  },
  {
    id: "CANON EF 40mm F2.8 STM.jpeg",
    name: "CANON EF 40mm F2.8 STM",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON EF 40mm F2.8 STM.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "SCANON EF 50mm F1.4",
    name: "CANON EF 50mm F1.4",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON EF 50mm F1.4.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "CANON EF 75-3004-5.6.jpeg",
    name: "CANON EF 75-3004-5.6",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON EF 75-3004-5.6.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "CANON EF 85mm F1.8",
    name: "CANON EF 85mm F1.8",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON EF 85mm F1.8.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "CANON FISHEYE EF 8-15mm    ",
    name: "CANON FISHEYE EF 8-15mm",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON FISHEYE EF 8-15mm.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "CANON RF 15-35mm F2.8 USM.jpeg    ",
    name: "CANON RF 15-35mm F2.8 USM",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON RF 15-35mm F2.8 USM.jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "CANON RF 85mm F2 STM .jpeg    ",
    name: "CANON RF 85mm F2 STM",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/CANON RF 85mm F2 STM .jpeg",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "TAMRON (Canon EF mount) 90mm MACRO 2.8    ",
    name: "TAMRON (Canon EF mount) 90mm MACRO 2.8    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/TAMRON (Canon EF mount) 90mm MACRO 2.8 .jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },

  // =====


  
  // ======

  {
    id: "NIKKOR Z 24-200-4-6.3    ",
    name: "NIKKOR Z 24-200-4-6.3    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/NIKKOR Z 24-200-4-6.3.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "NIKKOR Z 28-2.8    ",
    name: "NIKKOR Z 28-2.8    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/NIKKOR Z 28-2.8.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },

  {
    id: "NIKKOR Z 85-1.8 S    ",
    name: "NIKKOR Z 85-1.8 S    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/NIKKOR Z 85-1.8 S.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "NIKKOR Z DX 50-250-4.5-6.3    ",
    name: "NIKKOR Z DX 50-250-4.5-6.3    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/NIKKOR Z DX 50-250-4.5-6.3.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },

  // =====

  {
    id: "TAMRON (Canon EF mount) 90mm MACRO 2.8    ",
    name: "TAMRON (Canon EF mount) 90mm MACRO 2.8    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/TAMRON (Canon EF mount) 90mm MACRO 2.8 .jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "TAMRON 17-28mm F-2.8    ",
    name: "TAMRON 17-28mm F-2.8   ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/TAMRON 17-28mm F-2.8.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "TAMRON 20mm F-2.8   ",
    name: "TAMRON 20mm F-2.8   ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/TAMRON 20mm F-2.8.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  {
    id: "TAMRON 24mm F-2.8    ",
    name: "TAMRON 24mm F-2.8    ",
    logo: "https://media.raihsuite.com/RS0009/web/Lenses/TAMRON 24mm F-2.8.jpeg    ",
    description: "High-quality third-party lenses",
    models: [
      {
        id: "sigma-85-1.4",
        name: "Sigma 85mm f/1.4 Art",
        pricePerDay: "$22",
        description: "Superior portrait lens",
        specs: ["Multiple Mounts", "f/1.4 Aperture", "Exceptional Quality"]
      },
      {
        id: "sigma-14-24",
        name: "Sigma 14-24mm f/2.8 Art",
        pricePerDay: "$26",
        description: "Ultra-wide zoom for landscapes",
        specs: ["Multiple Mounts", "f/2.8 Constant", "Rare Glasses"]
      }
    ]
  },
  
];
