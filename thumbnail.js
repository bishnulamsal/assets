// 20 Aspect Ratios
        const resolutionOptions = [
            { val: "720", label: "01. Plus UI &amp; Blogger Standard (1280 × 720)", w: 1280, h: 720 },
            { val: "1080", label: "02. Full HD Widescreen (1920 × 1080)", w: 1920, h: 1080 },
            { val: "sq_1200", label: "03. Instagram &amp; Pinterest Square (1200 × 1200)", w: 1200, h: 1200 },
            { val: "og", label: "04. Facebook / OpenGraph Card (1200 × 630)", w: 1200, h: 630 },
            { val: "shorts", label: "05. Vertical Story &amp; Shorts (1080 × 1920)", w: 1080, h: 1920 },
            { val: "sq_800", label: "06. Blogger Square Card (800 × 800)", w: 800, h: 800 },
            { val: "banner_31", label: "07. Web Header Banner (1200 × 400)", w: 1200, h: 400 },
            { val: "banner_41", label: "08. Ultra Wide Banner (1600 × 400)", w: 1600, h: 400 },
            { val: "twitter", label: "09. Twitter / X Header Card (1200 × 600)", w: 1200, h: 600 },
            { val: "linkedin", label: "10. LinkedIn Post Image (1200 × 627)", w: 1200, h: 627 },
            { val: "pinterest", label: "11. Pinterest Tall Pin (1000 × 1500)", w: 1000, h: 1500 },
            { val: "yt_thumb", label: "12. YouTube Video Thumbnail (1280 × 720)", w: 1280, h: 720 },
            { val: "blog_feed", label: "13. Medium Blog Feed Cover (1000 × 525)", w: 1000, h: 525 },
            { val: "fb_cover", label: "14. Facebook Cover Banner (820 × 312)", w: 820, h: 312 },
            { val: "ig_portrait", label: "15. Instagram Portrait Card (1080 × 1350)", w: 1080, h: 1350 },
            { val: "display_ad", label: "16. Google Display Ad Banner (970 × 250)", w: 970, h: 250 },
            { val: "sq_600", label: "17. Micro Thumbnail Square (600 × 600)", w: 600, h: 600 },
            { val: "card_32", label: "18. Classic Photo Ratio (1200 × 800)", w: 1200, h: 800 },
            { val: "wide_21", label: "19. Cinematic Widescreen (1200 × 600)", w: 1200, h: 600 },
            { val: "hd_4k", label: "20. Ultra HD 4K Canvas (3840 × 2160)", w: 3840, h: 2160 }
        ];

        // 20 Layout Structures
        const layoutNames = [
            "01. Plus UI Official Light", "02. Plus UI Official Dark Mode", "03. Inverted Right Focus",
            "04. Centered Minimalist", "05. Angular Diagonal Slash", "06. Cyberpunk Neon Frame",
            "07. Floating Glassmorphism", "08. Modern Bold Impact", "09. Dual Category Pill Header",
            "10. Full Frame Hero Accent", "11. Tech Matrix Terminal", "12. Gradient Sunburst Wave",
            "13. Retro Comic Pop", "14. Soft Pastel Card Box", "15. High Contrast Dark Banner",
            "16. Circular Focus Ring", "17. Vertical Left Accent Bar", "18. Geometric Grid Overlay",
            "19. Newspaper Columnist", "20. Glitch Split Frame"
        ];

        // 20 Fonts
        const fontOptions = [
            { name: "Plus Jakarta Sans (Official)", family: "'Plus Jakarta Sans', sans-serif" },
            { name: "Poppins Bold", family: "'Poppins', sans-serif" },
            { name: "Inter Clean", family: "'Inter', sans-serif" },
            { name: "Space Grotesk Tech", family: "'Space Grotesk', sans-serif" },
            { name: "Montserrat Bold", family: "'Montserrat', sans-serif" },
            { name: "Oswald Condensed", family: "'Oswald', sans-serif" },
            { name: "Playfair Editorial Serif", family: "'Playfair Display', serif" },
            { name: "Fira Code Developer", family: "'Fira Code', monospace" },
            { name: "Bangers Comic Dynamic", family: "'Bangers', cursive" },
            { name: "Cinzel Luxury Classic", family: "'Cinzel', serif" },
            { name: "Syncopate Wide", family: "'Syncopate', sans-serif" },
            { name: "Anton Tall Headline", family: "'Anton', sans-serif" },
            { name: "Outfit Modern Clean", family: "'Outfit', sans-serif" },
            { name: "Bebas Neue Poster", family: "'Bebas Neue', cursive" },
            { name: "Syne Avant Garde", family: "'Syne', sans-serif" },
            { name: "Raleway Geometric", family: "'Raleway', sans-serif" },
            { name: "Work Sans Extra Bold", family: "'Work Sans', sans-serif" },
            { name: "Lobster Stylish Cursive", family: "'Lobster', cursive" },
            { name: "Pacifico Handwriting", family: "'Pacifico', cursive" },
            { name: "Caveat Natural Script", family: "'Caveat', cursive" }
        ];

        // 20 Color Palettes
        const colorPalettes = {
            plus_ui_official: { name: "01. Plus UI Official Clean Blue", bg: "#ffffff", text: "#0f172a", c1: "#0284c7", c2: "#e0f2fe", pillText1: "#ffffff", pillText2: "#0f172a" },
            plus_ui_dark: { name: "02. Plus UI Dark Obsidian", bg: "#090d16", text: "#f8fafc", c1: "#38bdf8", c2: "#1e293b", pillText1: "#0f172a", pillText2: "#38bdf8" },
            soft_1: { name: "03. Creamy Minimalist Lavender", bg: "#f4f1fe", text: "#1e1b4b", c1: "#7c5cfa", c2: "#e0e7ff", pillText1: "#ffffff", pillText2: "#1e1b4b" },
            soft_2: { name: "04. Japanese Matcha Mint", bg: "#f0fdf4", text: "#064e3b", c1: "#10b981", c2: "#d1fae5", pillText1: "#ffffff", pillText2: "#064e3b" },
            soft_3: { name: "05. Nordic Frost Arctic Blue", bg: "#f0f9ff", text: "#0c4a6e", c1: "#0284c7", c2: "#e0f2fe", pillText1: "#ffffff", pillText2: "#0c4a6e" },
            soft_4: { name: "06. Champagne Pastel Gold", bg: "#fffbeb", text: "#451a03", c1: "#d97706", c2: "#fef3c7", pillText1: "#ffffff", pillText2: "#451a03" },
            soft_5: { name: "07. Cotton Candy Pink &amp; Purple", bg: "#fdf2f8", text: "#831843", c1: "#db2777", c2: "#fce7f3", pillText1: "#ffffff", pillText2: "#831843" },
            vibrant_1: { name: "08. Cyberpunk Neon Yellow", bg: "#09090b", text: "#facc15", c1: "#f43f5e", c2: "#27272a", pillText1: "#ffffff", pillText2: "#facc15" },
            vibrant_2: { name: "09. Emerald Forest &amp; Gold", bg: "#022c22", text: "#ecfdf5", c1: "#10b981", c2: "#065f46", pillText1: "#ffffff", pillText2: "#ecfdf5" },
            vibrant_3: { name: "10. Sunset Orange &amp; Crimson", bg: "#450a0a", text: "#fef2f2", c1: "#ef4444", c2: "#7f1d1d", pillText1: "#ffffff", pillText2: "#fef2f2" },
            vibrant_4: { name: "11. Electric Indigo &amp; Cyan", bg: "#0f172a", text: "#f8fafc", c1: "#6366f1", c2: "#1e293b", pillText1: "#ffffff", pillText2: "#38bdf8" },
            vibrant_5: { name: "12. High-Vis Lime &amp; Charcoal", bg: "#000000", text: "#ffffff", c1: "#84cc16", c2: "#1a2e05", pillText1: "#000000", pillText2: "#84cc16" },
            theme_11: { name: "13. Black &amp; Pure Gold", bg: "#0a0a0a", text: "#fbbf24", c1: "#f59e0b", c2: "#292524", pillText1: "#000000", pillText2: "#fbbf24" },
            theme_12: { name: "14. Deep Ocean Blue &amp; Coral", bg: "#082f49", text: "#f0f9ff", c1: "#38bdf8", c2: "#0c4a6e", pillText1: "#0f172a", pillText2: "#f0f9ff" },
            theme_13: { name: "15. Warm Terracotta &amp; Sand", bg: "#291e1d", text: "#fef3c7", c1: "#f97316", c2: "#442e2b", pillText1: "#ffffff", pillText2: "#fef3c7" },
            theme_14: { name: "16. Hyper Synthwave Purple/Pink", bg: "#1e1b4b", text: "#f472b6", c1: "#c084fc", c2: "#312e81", pillText1: "#ffffff", pillText2: "#f472b6" },
            theme_15: { name: "17. High Contrast Black &amp; Yellow", bg: "#000000", text: "#facc15", c1: "#ffffff", c2: "#262626", pillText1: "#000000", pillText2: "#ffffff" },
            theme_16: { name: "18. Charcoal &amp; Rose Gold", bg: "#18181b", text: "#fda4af", c1: "#fb7185", c2: "#27272a", pillText1: "#ffffff", pillText2: "#fda4af" },
            theme_17: { name: "19. Corporate Slate Tech", bg: "#0f172a", text: "#38bdf8", c1: "#0ea5e9", c2: "#1e293b", pillText1: "#ffffff", pillText2: "#38bdf8" },
            theme_18: { name: "20. Velvet Plum &amp; Cream", bg: "#2e1065", text: "#f3e8ff", c1: "#a855f7", c2: "#3b0764", pillText1: "#ffffff", pillText2: "#f3e8ff" }
        };

        // 20 Font Awesome Free Icons
        const faIconOptions = [
            { label: "🚀 Rocket Launch", unicode: "\uf135" },
            { label: "💻 Laptop &amp; Code", unicode: "\uf5fc" },
            { label: "📥 Cloud Download", unicode: "\uf0ed" },
            { label: "🛡️ Shield Security", unicode: "\uf3ed" },
            { label: "⭐ Quality Star", unicode: "\uf005" },
            { label: "⚙️ Gear Settings", unicode: "\uf013" },
            { label: "⚡ Fast Energy", unicode: "\uf0e7" },
            { label: "🔥 Fire Hot", unicode: "\uf06d" },
            { label: "🌐 Global Web", unicode: "\uf0ac" },
            { label: "💎 Diamond Gem", unicode: "\uf3a5" },
            { label: "📰 Newspaper Article", unicode: "\uf1ea" },
            { label: "🎯 Target Reticle", unicode: "\uf140" },
            { label: "🎨 Design Palette", unicode: "\uf53f" },
            { label: "💡 Innovation Bulb", unicode: "\uf0eb" },
            { label: "🏆 Winner Trophy", unicode: "\uf091" },
            { label: "🔒 Lock Protection", unicode: "\uf023" },
            { label: "📢 Bullhorn Alert", unicode: "\uf0a1" },
            { label: "✨ Magic Sparkles", unicode: "\ue2ca" },
            { label: "🅰️ Blogger Brand", unicode: "\uf37d" },
            { label: "📁 Custom Upload File", unicode: "custom" }
        ];

        // 20 Options Each for Layers 1 to 4
        const layer1Names = [
            "01. Dual Corner Blobs (Plus UI Default)", "02. Dual Opposite Circles", "03. Rounded Corner Rectangles",
            "04. Diagonal Corner Triangles", "05. Quarter Arc Concentrics", "06. Hexagonal Corner Stamps",
            "07. Radial Wave Bursts", "08. Starburst Rays (Top/Bottom)", "09. Diamond Quadrants",
            "10. Floating Pill Badges", "11. Soft Squircle Pods", "12. Stepped Corner Blocks",
            "13. Curved Petal Flourishes", "14. Polygonal Shield Corners", "15. Corner Crosshair Anchors",
            "16. Rounded Corner Trapezoids", "17. Dual Offset Rings", "18. Layered Tear Drops",
            "19. Organic Fluid Splatters", "20. Angular Chamfer Cuts"
        ];

        const layer2Names = [
            "01. Soft Center Gradient Blob", "02. Isometric Grid Mesh", "03. Diagonal Slash Band",
            "04. Centered Circle Backdrop", "05. Rounded Card Box", "06. Polygonal Hexagon Shield",
            "07. Diamond Flare Prism", "08. Curved Wave Ribbon", "09. Vertical Split Pill",
            "10. Concentric Ring Pulse", "11. Perspective Grid Floor", "12. Horizon Sunburst Lines",
            "13. Oval Capsule Pod", "14. Starburst Rays Flare", "15. Arch Window Frame",
            "16. Octagonal Badge Shield", "17. Triangle Split Wave", "18. Parallelogram Banner",
            "19. Double Wave Ribbon", "20. Radial Gradient Sphere"
        ];

        const layer3Names = [
            "01. 3x3 Dot Grid Matrix (Plus UI)", "02. 5x5 Density Dot Grid", "03. Crosshairs Grid (+)",
            "04. Diagonal Hatch Lines", "05. Vertical Dash Bars", "06. Square Grid Network (#)",
            "07. Concentric Target Rings", "08. Chevron Arrows Grid", "09. Diamond Lattice Mesh",
            "10. Circular Dot Ring Array", "11. Wave Dot Matrix", "12. Binary Byte Code (0101)",
            "13. Plus Sign Array (+++)", "14. Honeycomb Hex Pattern", "15. Star Pattern Array (***)",
            "16. Zigzag Stitch Lines", "17. Diagonal Stripe Bars", "18. Radial Dot Sunburst",
            "19. Triangle Grid Array", "20. Micro Crosses Matrix"
        ];

        const layer4Names = [
            "01. Cyber Frame Corners", "02. Tech Target Reticle", "03. Digital HUD Corners",
            "04. Double Line Border Frame", "05. Corner L-Brackets &amp; Nodes", "06. Circuit Board Trace Lines",
            "07. Code Angle Brackets", "08. Minimalist Inner Border", "09. Glitch Noise Lines",
            "10. Ruler Scale Markings", "11. Top &amp; Bottom Rule Bars", "12. Bracketed Viewfinder Frame",
            "13. Tech Tag Marks &amp; Coordinates", "14. Geometric Corner Chamfers", "15. Futuristic Hex Outline",
            "16. Dashed Perimeter Frame", "17. Terminal Prompt Brackets", "18. Wireframe Box Outline",
            "19. Cross Section Grid Marks", "20. Minimal Edge Accent Caps"
        ];

        // 20 Ready Presets
        const presetDesigns = [
            { name: "01. Plus UI Official Light", res: "720", layout: 0, font: 0, theme: "plus_ui_official", icon: 0, l1: 0, l2: 0, l3: 0, l4: 0, title: "Getting Started &amp; Installation", tag1: "Plus UI", tag2: "v4" },
            { name: "02. Plus UI Dark Obsidian", res: "720", layout: 1, font: 0, theme: "plus_ui_dark", icon: 1, l1: 1, l2: 1, l3: 1, l4: 1, title: "Dark Mode Theme Configuration", tag1: "Blogger", tag2: "Pro" },
            { name: "03. Modern Tech Developer", res: "1080", layout: 10, font: 7, theme: "vibrant_4", icon: 1, l1: 5, l2: 1, l3: 11, l4: 5, title: "Mastering JavaScript &amp; APIs", tag1: "DEV", tag2: "2026" },
            { name: "04. Lavender Minimalist", res: "720", layout: 3, font: 12, theme: "soft_1", icon: 17, l1: 10, l2: 4, l3: 9, l4: 7, title: "Clean Blog UI Optimization", tag1: "Design", tag2: "Clean" },
            { name: "05. Matcha Mint SEO Tip", res: "sq_1200", layout: 8, font: 1, theme: "soft_2", icon: 0, l1: 2, l2: 0, l3: 0, l4: 0, title: "10 Instant SEO Traffic Hacks", tag1: "SEO", tag2: "Tips" },
            { name: "06. Cyberpunk Neon Fire", res: "720", layout: 5, font: 3, theme: "vibrant_1", icon: 7, l1: 7, l2: 6, l3: 2, l4: 0, title: "High Voltage Performance", tag1: "SPEED", tag2: "MAX" },
            { name: "07. Emerald Luxury Review", res: "og", layout: 6, font: 9, theme: "vibrant_2", icon: 4, l1: 13, l2: 5, l3: 13, l4: 14, title: "Premium Theme Benchmark", tag1: "Review", tag2: "5 Star" },
            { name: "08. Sunset Crimson Launch", res: "720", layout: 4, font: 11, theme: "vibrant_3", icon: 0, l1: 3, l2: 2, l3: 3, l4: 10, title: "Major System Update v5.0", tag1: "Update", tag2: "Live" },
            { name: "09. High-Vis Lime Tech", res: "shorts", layout: 7, font: 13, theme: "vibrant_5", icon: 6, l1: 11, l2: 10, l3: 5, l4: 2, title: "Speed Optimization Guide", tag1: "Mobile", tag2: "Fast" },
            { name: "10. Champagne Editorial", res: "720", layout: 18, font: 6, theme: "soft_4", icon: 10, l1: 12, l2: 14, l3: 8, l4: 3, title: "The Art of Blogging Content", tag1: "Guide", tag2: "Read" },
            { name: "11. Gold &amp; Black Luxury", res: "720", layout: 15, font: 9, theme: "theme_11", icon: 14, l1: 16, l2: 15, l3: 14, l4: 13, title: "Exclusive Monetization Tips", tag1: "VIP", tag2: "Income" },
            { name: "12. Deep Ocean Security", res: "1080", layout: 9, font: 4, theme: "theme_12", icon: 3, l1: 14, l2: 8, l3: 6, l4: 1, title: "Blogger Security Blueprint", tag1: "Security", tag2: "SSL" },
            { name: "13. Terracotta Creative", res: "sq_800", layout: 13, font: 18, theme: "theme_13", icon: 12, l1: 18, l2: 7, l3: 10, l4: 19, title: "Creative Branding Secrets", tag1: "Brand", tag2: "Style" },
            { name: "14. Synthwave Retro Pop", res: "720", layout: 12, font: 8, theme: "theme_14", icon: 16, l1: 6, l2: 13, l3: 15, l4: 8, title: "Retro Arcade Game Coding", tag1: "Retro", tag2: "Fun" },
            { name: "15. Newspaper Column", res: "720", layout: 18, font: 6, theme: "soft_3", icon: 10, l1: 0, l2: 4, l3: 4, l4: 10, title: "Weekly Tech News Digest", tag1: "News", tag2: "2026" },
            { name: "16. Glitch Split Frame", res: "720", layout: 19, font: 10, theme: "vibrant_1", icon: 8, l1: 19, l2: 16, l3: 11, l4: 8, title: "Glitch Fix &amp; Bug Reports", tag1: "Fix", tag2: "Code" },
            { name: "17. Nordic Frost Banner", res: "banner_31", layout: 16, font: 15, theme: "soft_3", icon: 8, l1: 4, l2: 17, l3: 16, l4: 7, title: "Minimal Header Graphic", tag1: "Web", tag2: "UI" },
            { name: "18. Rose Gold Social", res: "sq_1200", layout: 14, font: 16, theme: "theme_16", icon: 13, l1: 10, l2: 12, l3: 17, l4: 11, title: "Social Growth Strategy", tag1: "Social", tag2: "Pro" },
            { name: "19. Corporate Slate", res: "linkedin", layout: 2, font: 2, theme: "theme_17", icon: 5, l1: 15, l2: 3, l3: 2, l4: 4, title: "Enterprise Web Hosting", tag1: "Cloud", tag2: "Host" },
            { name: "20. Velvet Plum Magic", res: "pinterest", layout: 11, font: 17, theme: "theme_18", icon: 17, l1: 17, l2: 19, l3: 18, l4: 12, title: "Magic Visual Transformations", tag1: "Magic", tag2: "Arts" }
        ];

        const canvas = document.getElementById('thumbnailCanvas');
        const ctx = canvas.getContext('2d');
        let uploadedIcon = null;

        // Populate Form Controls
        function populateControls() {
            const resSelect = document.getElementById('resolutionSelect');
            resolutionOptions.forEach(r => {
                const opt = document.createElement('option');
                opt.value = r.val; opt.innerText = r.label;
                resSelect.appendChild(opt);
            });

            const layoutSelect = document.getElementById('layoutSelect');
            layoutNames.forEach((l, i) => {
                const opt = document.createElement('option');
                opt.value = i; opt.innerText = l;
                layoutSelect.appendChild(opt);
            });

            const fontSelect = document.getElementById('fontSelect');
            fontOptions.forEach(f => {
                const opt = document.createElement('option');
                opt.value = f.family; opt.innerText = f.name;
                opt.style.fontFamily = f.family;
                fontSelect.appendChild(opt);
            });

            const themeSelect = document.getElementById('themeSelect');
            Object.keys(colorPalettes).forEach(k => {
                const opt = document.createElement('option');
                opt.value = k; opt.innerText = colorPalettes[k].name;
                themeSelect.appendChild(opt);
            });

            const faSelect = document.getElementById('faIconSelect');
            faIconOptions.forEach((ic, idx) => {
                const opt = document.createElement('option');
                opt.value = idx; opt.innerText = ic.label;
                faSelect.appendChild(opt);
            });

            const populateLayer = (elemId, names) => {
                const sel = document.getElementById(elemId);
                names.forEach((n, idx) => {
                    const opt = document.createElement('option');
                    opt.value = idx; opt.innerText = n;
                    sel.appendChild(opt);
                });
            };

            populateLayer('g1_style', layer1Names);
            populateLayer('g2_style', layer2Names);
            populateLayer('g3_style', layer3Names);
            populateLayer('g4_style', layer4Names);

            const presetSelect = document.getElementById('presetSelect');
            presetDesigns.forEach((p, idx) => {
                const opt = document.createElement('option');
                opt.value = idx; opt.innerText = p.name;
                presetSelect.appendChild(opt);
            });
        }

        // Draw Canvas Layers
        function renderLayer1(W, H, colors, styleIdx, alpha, scale) {
            ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = colors.c1; ctx.strokeStyle = colors.c1; ctx.lineWidth = Math.max(2, W * 0.004);
            const r = (W * 0.22) * scale;
            switch(styleIdx) {
                case 0:
                    ctx.beginPath(); ctx.arc(-r * 0.15, -r * 0.15, r, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(W + (r * 0.1), H + (r * 0.1), r, 0, Math.PI * 2); ctx.fill();
                    break;
                case 1:
                    ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(W, H, r * 0.8, 0, Math.PI * 2); ctx.fill();
                    break;
                case 2:
                    ctx.beginPath(); ctx.roundRect(-r*0.4, -r*0.4, r*1.2, r*1.2, 32); ctx.fill();
                    ctx.beginPath(); ctx.roundRect(W - r*0.8, H - r*0.8, r*1.2, r*1.2, 32); ctx.fill();
                    break;
                case 3:
                    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 1.5, 0); ctx.lineTo(0, r * 1.5); ctx.closePath(); ctx.fill();
                    ctx.beginPath(); ctx.moveTo(W, H); ctx.lineTo(W - r * 1.5, H); ctx.lineTo(W, H - r * 1.5); ctx.closePath(); ctx.fill();
                    break;
                case 4:
                    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI/2); ctx.stroke();
                    ctx.beginPath(); ctx.arc(0, 0, r*0.7, 0, Math.PI/2); ctx.stroke();
                    break;
                default:
                    ctx.beginPath(); ctx.arc(-r * 0.15, -r * 0.15, r, 0, Math.PI * 2); ctx.fill();
                    break;
            }
            ctx.restore();
        }

        function renderLayer2(W, H, colors, styleIdx, alpha, scale) {
            ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = colors.c2; ctx.strokeStyle = colors.c1; ctx.lineWidth = Math.max(2, W * 0.003);
            const s = scale;
            if (styleIdx === 0) {
                const grad0 = ctx.createLinearGradient(W * 0.1, H * 0.1, W * 0.5, H * 0.9);
                grad0.addColorStop(0, colors.c2); grad0.addColorStop(1, colors.c1 + "20");
                ctx.fillStyle = grad0;
                ctx.beginPath(); ctx.moveTo(W * 0.2, H * 0.15);
                ctx.bezierCurveTo(W * 0.45 * s, H * 0.1, W * 0.5 * s, H * 0.6, W * 0.35, H * 0.95);
                ctx.bezierCurveTo(W * 0.15, H * 0.9, W * 0.05, H * 0.5, W * 0.2, H * 0.15); ctx.closePath(); ctx.fill();
            } else {
                ctx.beginPath(); ctx.arc(W*0.35, H*0.5, (H*0.4)*s, 0, Math.PI*2); ctx.fill();
            }
            ctx.restore();
        }

        function renderLayer3(W, H, colors, styleIdx, alpha, scale) {
            ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = colors.text; ctx.strokeStyle = colors.text; ctx.lineWidth = Math.max(1.5, W * 0.002);
            const gap = Math.max(12, W * 0.018 * scale);
            const dotR = Math.max(2, W * 0.004 * scale);
            for(let r=0; r<3; r++) for(let c=0; c<3; c++) {
                ctx.beginPath(); ctx.arc(W*0.9 + c*gap, H*0.1 + r*gap, dotR, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(W*0.06 + c*gap, H*0.8 + r*gap, dotR, 0, Math.PI*2); ctx.fill();
            }
            ctx.restore();
        }

        function renderLayer4(W, H, colors, styleIdx, alpha, scale) {
            ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = colors.c1; ctx.lineWidth = Math.max(2, W * 0.003 * (scale/30));
            const m = W * 0.03, l = W * 0.04;
            ctx.beginPath(); ctx.moveTo(m, m + l); ctx.lineTo(m, m); ctx.lineTo(m + l, m); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(W - m, H - m - l); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m - l, H - m); ctx.stroke();
            ctx.restore();
        }

        // Main Thumbnail Renderer
        function renderThumbnail() {
            const resVal = document.getElementById('resolutionSelect').value;
            const resObj = resolutionOptions.find(r => r.val === resVal) || resolutionOptions[0];
            let W = resObj.w, H = resObj.h;

            canvas.width = W; canvas.height = H;
            document.getElementById('resBadge').innerText = `${W} × ${H}`;

            const isCustom = document.getElementById('customColorToggle').checked;
            let colors = colorPalettes[document.getElementById('themeSelect').value] || colorPalettes['plus_ui_official'];

            if (isCustom) {
                colors = {
                    bg: document.getElementById('customBg').value,
                    text: document.getElementById('customText').value,
                    c1: document.getElementById('customAccent1').value,
                    c2: document.getElementById('customAccent2').value,
                    pillText1: "#ffffff",
                    pillText2: document.getElementById('customText').value
                };
            }

            const fontFam = document.getElementById('fontSelect').value;
            const layoutIdx = parseInt(document.getElementById('layoutSelect').value) || 0;

            // Fill Background
            ctx.fillStyle = colors.bg;
            ctx.fillRect(0, 0, W, H);

            // Render 4 Quad-Layers
            if (document.getElementById('g1_enable').checked) {
                renderLayer1(W, H, colors, parseInt(document.getElementById('g1_style').value)||0, parseInt(document.getElementById('g1_alpha').value)/100, parseInt(document.getElementById('g1_scale').value)/100);
            }
            if (document.getElementById('g2_enable').checked) {
                renderLayer2(W, H, colors, parseInt(document.getElementById('g2_style').value)||0, parseInt(document.getElementById('g2_alpha').value)/100, parseInt(document.getElementById('g2_scale').value)/100);
            }
            if (document.getElementById('g3_enable').checked) {
                renderLayer3(W, H, colors, parseInt(document.getElementById('g3_style').value)||0, parseInt(document.getElementById('g3_alpha').value)/100, parseInt(document.getElementById('g3_scale').value)/100);
            }
            if (document.getElementById('g4_enable').checked) {
                renderLayer4(W, H, colors, parseInt(document.getElementById('g4_style').value)||0, parseInt(document.getElementById('g4_alpha').value)/100, parseInt(document.getElementById('g4_scale').value)/100);
            }

            // Post Title &amp; Badges
            let titleText = document.getElementById('titleInput').value || "Getting Started &amp; Installation";
            const tag1 = document.getElementById('tag1Input').value || "";
            const tag2 = document.getElementById('tag2Input').value || "";

            if (document.getElementById('uppercaseToggle').checked) titleText = titleText.toUpperCase();

            let textX = W * 0.14, textY = H * 0.35, textAlign = "left";
            if (layoutIdx === 3) { textX = W * 0.5; textY = H * 0.35; textAlign = "center"; }
            else if (layoutIdx === 2) { textX = W * 0.86; textY = H * 0.35; textAlign = "right"; }

            ctx.textAlign = textAlign;

            if (document.getElementById('shadowToggle').checked) {
                ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 12; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 3;
            } else {
                ctx.shadowColor = "transparent";
            }

            ctx.fillStyle = colors.text;
            const titleFontSize = Math.round(W * 0.052);
            ctx.font = `800 ${titleFontSize}px ${fontFam}`;
            
            const words = titleText.split(" ");
            let line = "", currentY = textY;
            const maxWidth = (layoutIdx === 3) ? W * 0.8 : W * 0.52;

            for (let n = 0; n < words.length; n++) {
                const testLine = line + words[n] + " ";
                const metrics = ctx.measureText(testLine);
                if (metrics.width > maxWidth &amp;&amp; n > 0) {
                    ctx.fillText(line, textX, currentY);
                    line = words[n] + " ";
                    currentY += titleFontSize * 1.2;
                } else {
                    line = testLine;
                }
            }
            ctx.fillText(line, textX, currentY);

            // Render Badges
            if (tag1 || tag2) {
                ctx.shadowColor = "transparent";
                const badgeY = currentY + (H * 0.08);
                const badgeHeight = H * 0.08;
                const fontPillSize = Math.round(W * 0.018);
                ctx.font = `700 ${fontPillSize}px ${fontFam}`;
                
                let pill1Width = tag1 ? ctx.measureText(tag1).width + (W * 0.04) : 0;
                let pill2Width = tag2 ? ctx.measureText(tag2).width + (W * 0.04) : 0;
                let totalWidth = pill1Width + pill2Width;

                let startX = textX;
                if (textAlign === "center") startX = (W / 2) - (totalWidth / 2);
                else if (textAlign === "right") startX = textX - totalWidth;

                ctx.fillStyle = colors.c2;
                ctx.beginPath(); ctx.roundRect(startX, badgeY, totalWidth, badgeHeight, badgeHeight / 2); ctx.fill();

                if (tag1) {
                    ctx.fillStyle = colors.c1;
                    ctx.beginPath(); ctx.roundRect(startX, badgeY, pill1Width, badgeHeight, badgeHeight / 2); ctx.fill();
                    ctx.fillStyle = colors.pillText1; ctx.textAlign = "center"; ctx.textBaseline = "middle";
                    ctx.fillText(tag1, startX + (pill1Width / 2), badgeY + (badgeHeight / 2));
                }

                if (tag2) {
                    ctx.fillStyle = colors.pillText2; ctx.textAlign = "center"; ctx.textBaseline = "middle";
                    const pill2X = tag1 ? startX + pill1Width : startX;
                    ctx.fillText(tag2, pill2X + (pill2Width / 2), badgeY + (badgeHeight / 2));
                }

                ctx.textBaseline = "alphabetic";
            }

            // Draw FontAwesome Icon / Custom PNG Overlay
            ctx.shadowColor = "transparent";
            const iconScale = parseInt(document.getElementById('iconScale').value) / 100;
            const offX = parseInt(document.getElementById('iconOffsetX').value);
            const offY = parseInt(document.getElementById('iconOffsetY').value);

            let iconX = (W * 0.74) + offX;
            let iconY = (H * 0.52) + offY;
            let iconSize = (W * 0.22) * iconScale;

            const iconIdx = parseInt(document.getElementById('faIconSelect').value) || 0;
            const faObj = faIconOptions[iconIdx];

            if (uploadedIcon &amp;&amp; faObj.unicode === 'custom') {
                ctx.save();
                ctx.beginPath(); ctx.arc(iconX, iconY, iconSize / 2, 0, Math.PI * 2); ctx.clip();
                ctx.drawImage(uploadedIcon, iconX - (iconSize / 2), iconY - (iconSize / 2), iconSize, iconSize);
                ctx.restore();
            } else if (faObj &amp;&amp; faObj.unicode !== 'custom') {
                ctx.save();
                ctx.fillStyle = colors.c1;
                ctx.font = `900 ${Math.round(iconSize)}px "Font Awesome 6 Free", "Font Awesome 6 Brands"`;
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillText(faObj.unicode, iconX, iconY);
                ctx.restore();
            }
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMsg').innerText = msg;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 2500);
        }

        function copyCanvasImage() {
            canvas.toBlob(blob => {
                try {
                    navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                    showToast("Image copied to clipboard!");
                } catch (e) {
                    showToast("Clipboard copy failed. Download directly.");
                }
            });
        }

        function loadPreset(idx) {
            const p = presetDesigns[idx];
            if (!p) return;
            document.getElementById('resolutionSelect').value = p.res;
            document.getElementById('layoutSelect').value = p.layout;
            document.getElementById('fontSelect').value = fontOptions[p.font].family;
            document.getElementById('themeSelect').value = p.theme;
            document.getElementById('faIconSelect').value = p.icon;
            document.getElementById('g1_style').value = p.l1;
            document.getElementById('g2_style').value = p.l2;
            document.getElementById('g3_style').value = p.l3;
            document.getElementById('g4_style').value = p.l4;
            document.getElementById('titleInput').value = p.title;
            document.getElementById('tag1Input').value = p.tag1;
            document.getElementById('tag2Input').value = p.tag2;
            renderThumbnail();
            showToast(`Loaded Preset: ${p.name}`);
        }

        function randomizeDesign() {
            document.getElementById('themeSelect').value = Object.keys(colorPalettes)[Math.floor(Math.random() * 20)];
            document.getElementById('layoutSelect').value = Math.floor(Math.random() * 20).toString();
            document.getElementById('g1_style').value = Math.floor(Math.random() * 20).toString();
            document.getElementById('g2_style').value = Math.floor(Math.random() * 20).toString();
            document.getElementById('g3_style').value = Math.floor(Math.random() * 20).toString();
            document.getElementById('g4_style').value = Math.floor(Math.random() * 20).toString();
            document.getElementById('faIconSelect').value = Math.floor(Math.random() * 19).toString();
            renderThumbnail();
            showToast("Randomized design!");
        }

        function resetToDefaults() {
            loadPreset(0);
            showToast("Reset to defaults!");
        }

        window.onload = function() {
            populateControls();

            const inputs = [
                'resolutionSelect', 'layoutSelect', 'fontSelect', 'themeSelect', 'titleInput', 
                'tag1Input', 'tag2Input', 'shadowToggle', 'uppercaseToggle', 'customBg', 'customText', 
                'customAccent1', 'customAccent2', 'iconScale', 'iconOffsetX', 'iconOffsetY', 'faIconSelect',
                'g1_enable', 'g1_style', 'g1_alpha', 'g1_scale',
                'g2_enable', 'g2_style', 'g2_alpha', 'g2_scale',
                'g3_enable', 'g3_style', 'g3_alpha', 'g3_scale',
                'g4_enable', 'g4_style', 'g4_alpha', 'g4_scale'
            ];

            inputs.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.addEventListener('input', renderThumbnail);
                    el.addEventListener('change', renderThumbnail);
                }
            });

            document.getElementById('customColorToggle').addEventListener('change', (e) => {
                document.getElementById('customColorPanel').classList.toggle('hidden', !e.target.checked);
                renderThumbnail();
            });

            document.getElementById('iconInput').addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(evt) {
                        const img = new Image();
                        img.onload = function() {
                            uploadedIcon = img;
                            document.getElementById('faIconSelect').value = '19'; // Custom
                            renderThumbnail();
                        };
                        img.src = evt.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });

            document.getElementById('downloadBtn').addEventListener('click', () => {
                const link = document.createElement('a');
                link.download = `plusui-thumbnail-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png', 1.0);
                link.click();
            });

            renderThumbnail();
        };
