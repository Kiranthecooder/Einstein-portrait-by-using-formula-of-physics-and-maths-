const F = String.raw`
#Class 1-3
a+b=b+a|a×0=0|a×1=a|a+0=a|a−a=0|Dividend=Divisor×Quotient+Remainder|Perimeter of square=4a|Perimeter of rectangle=2(l+b)|1 m=100 cm|1 km=1000 m|1 kg=1000 g|1 L=1000 mL|1 h=60 min|Rs 1=100 paisa
#Class 4-5
Area of rectangle=l×b|Area of square=a²|Average=Sum/Number|Profit=SP−CP|Loss=CP−SP|Volume of cube=a³|Volume of cuboid=l×b×h|∠sum of triangle=180°|∠sum of quadrilateral=360°|a/b+c/d=(ad+bc)/bd|a/b×c/d=ac/bd|LCM×HCF=a×b|x%=x/100
#Class 6-8
SI=PTR/100|A=P(1+R/100)ᵀ|CI=A−P|Profit%=Profit/CP×100|Speed=d/t|Density=m/V|Pressure=F/A|aᵐ×aⁿ=aᵐ⁺ⁿ|aᵐ/aⁿ=aᵐ⁻ⁿ|(aᵐ)ⁿ=aᵐⁿ|a⁰=1|a⁻ⁿ=1/aⁿ|(a+b)²=a²+2ab+b²|(a−b)²=a²−2ab+b²|a²−b²=(a−b)(a+b)|C=2πr|A=πr²|Area of triangle=½bh|a²+b²=c²|Area of trapezium=½h(a+b)|V(cylinder)=πr²h|F=9C/5+32|K=C+273.15
#Class 9-10
(a+b)³=a³+b³+3ab(a+b)|(a−b)³=a³−b³−3ab(a−b)|a³+b³=(a+b)(a²−ab+b²)|a³−b³=(a−b)(a²+ab+b²)|x=(−b±√(b²−4ac))/2a|Δ=b²−4ac|tₙ=a+(n−1)d|Sₙ=n/2[2a+(n−1)d]|tₙ=arⁿ⁻¹|Sₙ=a(rⁿ−1)/(r−1)|m=(y₂−y₁)/(x₂−x₁)|y=mx+c|d=√((x₂−x₁)²+(y₂−y₁)²)|sin²θ+cos²θ=1|1+tan²θ=sec²θ|1+cot²θ=cosec²θ|tanθ=sinθ/cosθ|V(cone)=⅓πr²h|V(sphere)=4/3πr³|SA(sphere)=4πr²|CSA(cone)=πrl|s=(a+b+c)/2|A=√(s(s−a)(s−b)(s−c))|P(E)=n(E)/n(S)|Mean=Σfx/N|n(A∪B)=n(A)+n(B)−n(A∩B)|logₐ(mn)=logₐm+logₐn|logₐ(m/n)=logₐm−logₐn|logₐmⁿ=n logₐm
v=u+at|s=ut+½at²|v²=u²+2as|F=ma|p=mv|W=Fs cosθ|KE=½mv²|PE=mgh|P=W/t|F=Gm₁m₂/r²|g=GM/R²|W=mg|V=IR|P=VI|H=I²Rt|R=ρl/A|Rs=R₁+R₂|1/Rp=1/R₁+1/R₂|v=fλ|f=1/T|1/f=1/v+1/u|m=−v/u|P=1/f|n=sin i/sin r|Q=mcΔT|η=output/input×100%|P=hρg|F₁/A₁=F₂/A₂
#Class 11-12 Mathematics
sin(A±B)=sinA cosB±cosA sinB|cos(A±B)=cosA cosB∓sinA sinB|tan(A±B)=(tanA±tanB)/(1∓tanA tanB)|sin2A=2sinA cosA|cos2A=1−2sin²A|a/sinA=b/sinB=c/sinC=2R|c²=a²+b²−2ab cosC|nPr=n!/(n−r)!|nCr=n!/(r!(n−r)!)|(x+y)ⁿ=ΣnCr xⁿ⁻ʳyʳ|eˣ=Σxⁿ/n!|ln(1+x)=x−x²/2+x³/3−…|i²=−1|z=r(cosθ+i sinθ)|(cosθ+i sinθ)ⁿ=cos nθ+i sin nθ|eⁱᶿ=cosθ+i sinθ|eⁱᵖⁱ+1=0|x²/a²+y²/b²=1|x²/a²−y²/b²=1|y²=4ax|(x−h)²+(y−k)²=r²|a·b=∣a∣∣b∣cosθ|d/dx xⁿ=nxⁿ⁻¹|d/dx sin x=cos x|d/dx cos x=−sin x|d/dx eˣ=eˣ|d/dx ln x=1/x|(uv)′=u′v+uv′|(u/v)′=(u′v−uv′)/v²|dy/dx=dy/du·du/dx|∫xⁿdx=xⁿ⁺¹/(n+1)+C|∫dx/x=ln∣x∣+C|∫eˣdx=eˣ+C|∫sin x dx=−cos x+C|∫u dv=uv−∫v du|∫dx/(a²+x²)=(1/a)tan⁻¹(x/a)+C|σ²=Σ(x−x̄)²/N|S∞=a/(1−r)|Σn=n(n+1)/2|Σn²=n(n+1)(2n+1)/6|Σn³=[n(n+1)/2]²
#Class 11-12 Physics
R=u²sin2θ/g|H=u²sin²θ/2g|a=v²/r|τ=r×F|L=Iω|τ=Iα|KE=½Iω²|T=2π√(l/g)|T=2π√(m/k)|F=−kx|vₑ=√(2GM/R)|Y=stress/strain|p+½ρv²+ρgh=const|A₁v₁=A₂v₂|F=6πηrv|PV=nRT|PV=⅓Nmc̄²|E=3/2 kT|ΔQ=ΔU+ΔW|η=1−T₂/T₁|PVᵞ=const|Cp−Cv=R|P=σAeT⁴|λₘT=b|F=kq₁q₂/r²|E=F/q|V=kq/r|∮E·dA=q/ε₀|C=ε₀A/d|U=½CV²|I=nAvₑe|F=qv×B|F=BIl sinθ|B=μ₀I/2πr|B=μ₀nI|ε=−dΦ/dt|X_L=ωL|X_C=1/ωC|Z=√(R²+(X_L−X_C)²)|f₀=1/2π√(LC)|n=1/sin C|d sinθ=nλ|β=λD/d|E=hf|hf=Φ+½mv²ₘₐₓ|λ=h/p|E=mc²|N=N₀e^(−λt)|T½=ln2/λ|1/λ=R(1/n₁²−1/n₂²)|Eₙ=−13.6/n² eV|Δx·Δp≥ℏ/2
#BSc CSIT Calculus
lim(x→0) sin x/x=1|lim(1+1/n)ⁿ=e|f′(x)=lim[f(x+h)−f(x)]/h|f′(c)=(f(b)−f(a))/(b−a)|∫ₐᵇf(x)dx=F(b)−F(a)|f(x)=Σf⁽ⁿ⁾(a)(x−a)ⁿ/n!|V=π∫y²dx|L=∫√(1+y′²)dx|∇f=(fx,fy,fz)|∇·F|∇×F|y′+Py=Q, IF=e^∫Pdx|ay″+by′+cy=0 ⇒ am²+bm+c=0|∮(Pdx+Qdy)=∬(Qx−Py)dA|L{eᵃᵗ}=1/(s−a)|L{tⁿ}=n!/sⁿ⁺¹|a₀/2+Σ(aₙcos nx+bₙsin nx)|Γ(n)=(n−1)!
#BSc CSIT Linear Algebra
Ax=b|x=A⁻¹b|det(A−λI)=0|Av=λv|(AB)ᵀ=BᵀAᵀ|(AB)⁻¹=B⁻¹A⁻¹|A⁻¹=adj(A)/det(A)|det(AB)=det A·det B|rank A+nullity A=n|x̂=(AᵀA)⁻¹Aᵀb|proj_u v=(v·u/u·u)u|A=PDP⁻¹|A=LU|A=UΣVᵀ|T(au+bv)=aT(u)+bT(v)|tr(A)=Σλᵢ
#BSc CSIT Discrete Structures
¬(p∧q)≡¬p∨¬q|¬(p∨q)≡¬p∧¬q|p→q≡¬p∨q|¬∀xP(x)≡∃x¬P(x)|A⊆B|(A∪B)′=A′∩B′|Σdeg(v)=2∣E∣|V−E+F=2|E=V−1 (tree)|Kₙ edges=n(n−1)/2|aₙ=aₙ₋₁+aₙ₋₂|a≡b (mod m)|aᵖ⁻¹≡1 (mod p)|gcd(a,b)=gcd(b,a mod b)|⌈n/k⌉|2ⁿ subsets|Cₙ=(2n)!/((n+1)!n!)
#BSc CSIT Statistics
P(A∪B)=P(A)+P(B)−P(A∩B)|P(A∣B)=P(A∩B)/P(B)|P(A∣B)=P(B∣A)P(A)/P(B)|E(X)=Σx·p(x)|Var(X)=E(X²)−[E(X)]²|P(X=k)=nCk pᵏqⁿ⁻ᵏ|P(X=k)=e^−λ λᵏ/k!|f(x)=e^(−(x−μ)²/2σ²)/σ√2π|z=(x−μ)/σ|r=cov(x,y)/σxσy|b=Σ(x−x̄)(y−ȳ)/Σ(x−x̄)²|x̄±z·σ/√n|t=(x̄−μ)/(s/√n)|χ²=Σ(O−E)²/E|CV=σ/x̄×100
#BSc CSIT Numerical Methods
x=(a+b)/2|xₙ₊₁=xₙ−f(xₙ)/f′(xₙ)|x₂=x₁−f(x₁)(x₁−x₀)/(f(x₁)−f(x₀))|P(x)=ΣyᵢLᵢ(x)|∫≈h/2[y₀+2Σyᵢ+yₙ]|∫≈h/3[y₀+4Σodd+2Σeven+yₙ]|∫≈3h/8[y₀+3y₁+3y₂+y₃]|yₙ₊₁=yₙ+hf(xₙ,yₙ)|y₁=y₀+(k₁+2k₂+2k₃+k₄)/6|f′(x)≈(f(x+h)−f(x−h))/2h|eᵣ=∣x−x*∣/∣x∣
#BSc CSIT Physics and Digital Logic
Ĥψ=Eψ|iℏ∂ψ/∂t=Ĥψ|Eₙ=n²h²/8mL²|J=σE|σ=neμ|Eg=hc/λ|np=nᵢ²|f(E)=1/(1+e^((E−E_F)/kT))|I=I₀(e^(qV/kT)−1)|I_C=βI_B|I_E=I_B+I_C|β=α/(1−α)|∇·E=ρ/ε₀|∇·B=0|∇×E=−∂B/∂t|∇×B=μ₀J+μ₀ε₀∂E/∂t|A+A′=1|A·A′=0|A+AB=A|(A+B)′=A′B′|(AB)′=A′+B′|S=A⊕B|C=AB|Q₊=JQ′+K′Q|Q₊=D
#BSc CSIT Computing
T(n)=aT(n/b)+f(n)|O(1)<O(log n)<O(n)<O(n log n)<O(n²)|H=−Σpᵢlog₂pᵢ|C=B log₂(1+S/N)|S=1/((1−p)+p/n)|hosts=2ʰ−2|h(k)=k mod m|y=σ(wᵀx+b)|w←w−η∇L|c=mᵉ mod n|m=cᵈ mod n
`;
