import React, { useState, useEffect } from "react";


import dmaxImg from '../assets/dmax.jpeg';       // <-- CORRECCIÓN A .jpeg
import silveradoImg from '../assets/silverado.jpeg'; 
import joyImg from '../assets/joy.jpeg';           
import sailImg from '../assets/sail.jpeg';         



const CHEVY_BLUE_DARK = "#004A99";
const CHEVY_BLUE_LIGHT = "#007BC0";
const ACCENT_YELLOW = "#FFD100";
const BACKGROUND_LIGHT = "#F8F9FA";
const TEXT_DARK = "#212529";
const TEXT_MUTED = "#6c757d";


interface VehicleData {
    model: string;
    description: string;
    price: string;
    linkUrl: string;
    linkLabel: string;
    imageUrl: string; 
    specs: { 
        Motor: string; Potencia: string; Torque: string; Transmision: string; Traccion: string; Cilindraje: string;
    }
}



const dmaxData: VehicleData = {
    model: "Chevrolet D-Max",
    description: "La pickup robusta y confiable, líder en el mercado ecuatoriano. Tecnología superior para el trabajo y aventura.",
    price: "$28,500",
    linkUrl: "dmax",
    linkLabel: "Ver Ficha Técnica",
    imageUrl: dmaxImg, // USANDO LA IMAGEN IMPORTADA
    specs: {
        Motor: "3.0L Turbo Diesel VGS", Potencia: "188 hp", Torque: "450 Nm", 
        Transmision: "Automática/Manual de 6 velocidades", Traccion: "4x4 con reductora", Cilindraje: "2,999 cc"
    }
};

const silveradoData: VehicleData = {
    model: "Chevrolet Silverado",
    description: "El poder V8 con equipamiento de lujo. Rendimiento superior para los desafíos más grandes y el confort diario.",
    price: "$45,999",
    linkUrl: "silverado",
    linkLabel: "Ver Ficha Técnica",
    imageUrl: silveradoImg, // USANDO LA IMAGEN IMPORTADA
    specs: {
        Motor: "6.2L V8 EcoTec3", Potencia: "420 hp", Torque: "460 lb-ft", 
        Transmision: "Automática de 10 velocidades", Traccion: "4x4 Selectable", Cilindraje: "6,162 cc"
    }
};

const joyData: VehicleData = {
    model: "Chevrolet Joy",
    description: "Compacto, eficiente y con estilo. Tu compañero ideal para la ciudad, con toda la tecnología que necesitas.",
    price: "$14,500",
    linkUrl: "joy",
    linkLabel: "Descubrir Precios",
    imageUrl: joyImg, // USANDO LA IMAGEN IMPORTADA
    specs: {
        Motor: "1.0L Ecotec", Potencia: "78 hp", Torque: "95 Nm", 
        Transmision: "Manual de 5 velocidades", Traccion: "Delantera (FWD)", Cilindraje: "999 cc"
    }
};

const sailData: VehicleData = {
    model: "Chevrolet Sail",
    description: "El sedán más vendido, ideal para la familia. Confiabilidad, espacio y economía en un solo auto.",
    price: "$16,800",
    linkUrl: "sail",
    linkLabel: "Conoce el Sail",
    imageUrl: sailImg, // USANDO LA IMAGEN IMPORTADA
    specs: {
        Motor: "1.5L VVT", Potencia: "103 hp", Torque: "141 Nm", 
        Transmision: "Manual de 5 velocidades", Traccion: "Delantera (FWD)", Cilindraje: "1,485 cc"
    }
};

const VEHICLE_MAP: { [key: string]: VehicleData } = {
    [silveradoData.linkUrl]: silveradoData,
    [dmaxData.linkUrl]: dmaxData,
    [joyData.linkUrl]: joyData,
    [sailData.linkUrl]: sailData, 
};


function Preloader() {
    
    return (
        <div style={{
            display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh',
            flexDirection: 'column', backgroundColor: BACKGROUND_LIGHT, zIndex: 9999
        }}>
            <div className="spinner" style={{
                width: '60px', height: '60px', borderRadius: '50%', border: `8px solid ${TEXT_MUTED}`,
                borderTopColor: CHEVY_BLUE_DARK, animation: 'spin 1s linear infinite', marginBottom: '20px'
            }}>
            </div>
            <p style={{ color: TEXT_MUTED, fontSize: '1.2em' }}>Cargando la experiencia Chevrolet...</p>
        </div>
    );
}

function SpecificationsTable({ specs }: { specs: { [key: string]: string } }) {
    
    const specEntries = Object.entries(specs);
    
    return (
        <div style={{ border: `1px solid #E0E0E0`, borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            {specEntries.map(([key, value], index) => (
                <div key={key} style={{
                    display: 'flex', padding: '15px 20px', 
                    backgroundColor: index % 2 === 0 ? BACKGROUND_LIGHT : '#FFFFFF', 
                    borderBottom: index < specEntries.length - 1 ? '1px solid #E0E0E0' : 'none',
                }}>
                    <div style={{ flex: 1, color: CHEVY_BLUE_DARK, fontWeight: 'bold' }}>{key}</div>
                    <div style={{ flex: 1, textAlign: 'right', color: TEXT_DARK }}>{value}</div>
                </div>
            ))}
        </div>
    );
}

function ContactModal({ model, onClose }: { model: string, onClose: () => void }) {
    // Modal de contacto y cotización
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`¡Gracias ${name}! Hemos recibido tu solicitud de cotización para el ${model}. Revisaremos tu correo: ${email}`);
        onClose();
    };

    return (
        <div style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', 
            alignItems: 'center', zIndex: 1000 
        }}>
            <div style={{ 
                backgroundColor: 'white', padding: '30px', borderRadius: '10px', 
                maxWidth: '450px', width: '90%', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                fontFamily: "Roboto, Arial, sans-serif"
            }}>
                <h3 style={{ color: CHEVY_BLUE_DARK, borderBottom: `2px solid ${ACCENT_YELLOW}`, paddingBottom: '10px', marginBottom: '20px' }}>
                    Solicitud de Cotización: {model}
                </h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <input 
                        type="text" 
                        placeholder="Nombre Completo" 
                        required 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
                    />
                    <input 
                        type="email" 
                        placeholder="Correo Electrónico" 
                        required 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
                    />
                    <button 
                        type="submit" 
                        style={{ 
                            padding: '12px', backgroundColor: CHEVY_BLUE_DARK, color: 'white', 
                            border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' 
                        }}
                    >
                        Enviar Solicitud
                    </button>
                </form>
                <button 
                    onClick={onClose} 
                    style={{ 
                        marginTop: '15px', padding: '8px', border: 'none', 
                        backgroundColor: BACKGROUND_LIGHT, color: TEXT_DARK, borderRadius: '5px', cursor: 'pointer' 
                    }}
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
}




function Header() {
    return (
        <header style={{
            backgroundColor: CHEVY_BLUE_DARK, padding: "20px 40px", color: "#FFFFFF",
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)", fontFamily: "Roboto, Arial, sans-serif",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            position: 'sticky', top: 0, zIndex: 100 
        }}>
            <div style={{ fontSize: "1.8em", fontWeight: "900", letterSpacing: "1px" }}>
                CHEVROLET | ECUADOR
            </div>
        </header>
    );
}

function Footer() {
    return (
        <footer style={{
            backgroundColor: TEXT_DARK, color: "#e0e0e0", textAlign: "center",
            padding: "30px 20px", marginTop: "60px", fontFamily: "Roboto, Arial, sans-serif",
            fontSize: "0.9em"
        }}>
            <p>&copy; {new Date().getFullYear()} Chevrolet Ecuador. Experiencia y Diseño Profesional.</p>
        </footer>
    );
}

// 🔹 CardContainer (DISEÑO 3D REFORZADO)
function CardContainer({ children }: { children: React.ReactNode }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                width: "350px", 
                height: "auto", 
                fontFamily: "Roboto, Arial, sans-serif", 
                margin: "25px", 
                borderRadius: "15px", 
                overflow: "hidden", 
                backgroundColor: "#FFFFFF",
                boxShadow: isHovered ? '0 15px 30px rgba(0, 0, 0, 0.4)' : '0 8px 20px rgba(0, 0, 0, 0.2)', 
                transform: isHovered ? 'translateY(-12px) rotateX(2deg)' : 'translateY(0) rotateX(0deg)', 
                transition: "all 0.4s ease-out", 
                perspective: '1000px', 
                position: 'relative',
                border: 'none', 
            }}
        >
            {children}
            <div style={{ 
                height: '5px', 
                backgroundColor: isHovered ? ACCENT_YELLOW : CHEVY_BLUE_LIGHT, 
                transition: 'background-color 0.3s ease' 
            }}></div>
        </div>
    );
}

// 🔹 CardImage (Con efecto Zoom)
function CardImage({ src, alt }: { src: string, alt: string }) {
    return (
        <div style={{ overflow: 'hidden', borderRadius: '15px 15px 0 0' }}>
            <img
                src={src} 
                alt={alt}
                style={{
                    height: "220px",
                    width: "100%",
                    objectFit: "cover", 
                    filter: 'brightness(0.95)', 
                    transition: 'transform 0.4s ease-out',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} 
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
        </div>
    );
}

// 🔹 CardBody, CardTitle, CardText, CardLink 
function CardBody({ children }: { children: React.ReactNode }) {
  return <div style={{ padding: "25px 30px" }}>{children}</div>;
}

function CardTitle({ title }: { title: string }) {
  return (
    <h5
      style={{
        color: CHEVY_BLUE_DARK, 
        fontSize: "2.3em", 
        marginBottom: "8px",
        fontWeight: "900", 
        textTransform: 'uppercase', 
        letterSpacing: '1px' 
      }}
    >
      {title}
    </h5>
  );
}

function CardText({ text }: { text: string }) {
  const renderText = () => {
    if (text.startsWith('**Precio desde:')) {
      return (
        <p style={{ 
            color: CHEVY_BLUE_DARK, 
            fontSize: "1.6em", 
            fontWeight: "bold", 
            marginTop: "15px", 
            marginBottom: "10px" 
        }}>
          {text.split('**').map((part, index) => 
            index % 2 === 1 ? <span key={index} style={{ color: ACCENT_YELLOW }}>{part}</span> : part
          )}
        </p>
      );
    }
    return (
      <p style={{ color: TEXT_MUTED, fontSize: "1.0em", lineHeight: "1.6", marginBottom: "8px" }}>
        {text}
      </p>
    );
  };
  return renderText();
}

interface CardLinkPropsState { modelId: string; label: string; onClick: (id: string) => void; }

function CardLink({ modelId, label, onClick }: CardLinkPropsState) {
    const [isHovered, setIsHovered] = useState(false);

    const buttonStyles: React.CSSProperties = {
        display: "block",
        width: "100%",
        padding: "15px 15px",
        borderRadius: "8px", 
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "1.05em", 
        marginTop: "25px", 
        cursor: "pointer",
        backgroundColor: isHovered ? CHEVY_BLUE_LIGHT : 'transparent', 
        color: isHovered ? "#FFFFFF" : CHEVY_BLUE_DARK, 
        border: `2px solid ${CHEVY_BLUE_DARK}`, 
        boxShadow: isHovered ? '0 5px 15px rgba(0,0,0,0.2)' : 'none',
        transform: isHovered ? 'translateY(-3px)' : 'translateY(0)', 
        transition: "all 0.3s ease",
    };

    return (
        <button
            onClick={() => onClick(modelId)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={buttonStyles}
        >
            {label}
        </button>
    );
}


// --- 3. COMPONENTE DE PÁGINAS (Ficha Técnica) ---

interface VehicleCardPropsState { data: VehicleData; onViewSpecs: (id: string) => void; }

function VehicleCard({ data, onViewSpecs }: VehicleCardPropsState) {
    return (
        <CardContainer>
            {data.imageUrl && <CardImage src={data.imageUrl} alt={data.model} />}
            <CardBody>
                <CardTitle title={data.model} />
                <CardText text={data.description} />
                <CardText text={`**Precio desde:** ${data.price}`} />
                <CardLink modelId={data.linkUrl} label={data.linkLabel} onClick={onViewSpecs} />
            </CardBody>
        </CardContainer>
    );
}

function DMaxFichaTecnicaPage({ vehicleData, onBack, onOpenModal }: { vehicleData: VehicleData, onBack: () => void, onOpenModal: () => void }) {
    // Página de detalles de vehículo (ej: D-Max)
    const [isImageHovered, setIsImageHovered] = useState(false);
    
    return (
        <div style={{ 
            padding: '40px', maxWidth: '1100px', margin: '30px auto', 
            backgroundColor: "#FFFFFF", borderRadius: "10px", boxShadow: '0 5px 25px rgba(0,0,0,0.1)',
            fontFamily: "Roboto, Arial, sans-serif" 
        }}>
            
            <button 
                onClick={onBack} 
                style={{ 
                    backgroundColor: ACCENT_YELLOW, color: TEXT_DARK, border: 'none', 
                    padding: '12px 25px', borderRadius: '5px', fontWeight: 'bold', 
                    cursor: 'pointer', marginBottom: '30px', transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0b300")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ACCENT_YELLOW)}
            >
                &larr; Volver al Catálogo
            </button>
            
            <h1 style={{ color: CHEVY_BLUE_DARK, fontSize: "2.8em", marginBottom: "30px", fontWeight: "900", borderBottom: `4px solid ${CHEVY_BLUE_LIGHT}`, paddingBottom: "10px" }}>
                Ficha Técnica: {vehicleData.model}
            </h1>
            
            <div style={{ display: 'flex', gap: '50px', alignItems: 'flex-start' }}>
                <div style={{ flex: '1 1 50%' }}>
                    <div 
                        onMouseEnter={() => setIsImageHovered(true)}
                        onMouseLeave={() => setIsImageHovered(false)}
                        style={{ overflow: 'hidden', borderRadius: '8px', border: '5px solid #E0E0E0' }}
                    >
                        <img
                            src={vehicleData.imageUrl} 
                            alt={`${vehicleData.model} en detalle`}
                            style={{ 
                                width: "100%", height: "auto", maxHeight: "450px", objectFit: "cover", 
                                transform: isImageHovered ? 'scale(1.05)' : 'scale(1)', 
                                transition: 'transform 0.5s ease-in-out'
                            }}
                        />
                    </div>
                    <p style={{ marginTop: '15px', fontSize: '0.9em', color: TEXT_MUTED }}>{vehicleData.description}</p>
                </div>

                <div style={{ flex: '1 1 50%' }}>
                    <h2 style={{ color: CHEVY_BLUE_DARK, fontSize: "2em", marginTop: "0", marginBottom: "20px" }}>
                        Especificaciones Clave
                    </h2>
                    <SpecificationsTable specs={vehicleData.specs} />

                    <div style={{ padding: '20px', backgroundColor: BACKGROUND_LIGHT, marginTop: '30px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p style={{ fontSize: '1.1em', fontWeight: 'bold', color: TEXT_DARK }}>
                            Precio de Referencia: <span style={{ color: CHEVY_BLUE_DARK, fontSize: '1.4em' }}>{vehicleData.price}</span>
                        </p>
                        <button 
                            onClick={onOpenModal}
                            style={{ 
                                padding: '10px 20px', backgroundColor: ACCENT_YELLOW, color: TEXT_DARK, 
                                border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold',
                                transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0b300")}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ACCENT_YELLOW)}
                        >
                            Solicitar Cotización 📧
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- 4. COMPONENTE PRINCIPAL (Manejador de Estado, Carga y Modal) ---

export default function ChevroletEcuadorApp() {
    const [viewMode, setViewMode] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewSpecs = (id: string) => {
        setIsLoading(true);
        setTimeout(() => {
            setViewMode(id);
            setIsLoading(false);
            window.scrollTo(0, 0); 
        }, 500); 
    };

    const handleBackToCatalog = () => {
        setIsLoading(true);
        setTimeout(() => {
            setViewMode(null);
            setIsLoading(false);
            window.scrollTo(0, 0); 
        }, 300); 
    };

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const renderContent = () => {
        if (isLoading) {
            return <Preloader />;
        }
        
        if (viewMode) {
            const vehicle = VEHICLE_MAP[viewMode];
            return vehicle ? (
                <>
                    <DMaxFichaTecnicaPage vehicleData={vehicle} onBack={handleBackToCatalog} onOpenModal={handleOpenModal} />
                    {isModalOpen && <ContactModal model={vehicle.model} onClose={handleCloseModal} />}
                </>
            ) : <div>Vehículo no encontrado</div>;
        }

        // Vista de Catálogo
        return (
             <>
                <header style={{ textAlign: "center", padding: "60px 20px", backgroundColor: "#FFFFFF", marginBottom: "30px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                    <h1 style={{ color: CHEVY_BLUE_DARK, fontSize: "3em", marginBottom: "15px", fontWeight: "900" }}>
                        Catálogo Oficial Chevrolet Ecuador
                    </h1>
                    <p style={{ fontSize: "1.2em", color: TEXT_MUTED, maxWidth: "800px", margin: "0 auto" }}>
                        Explora nuestra gama premium de vehículos con diseño superior y tecnología de vanguardia.
                    </p>
                </header>
                
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", padding: "20px" }}>
                    <VehicleCard data={dmaxData} onViewSpecs={handleViewSpecs} />
                    <VehicleCard data={silveradoData} onViewSpecs={handleViewSpecs} />
                    <VehicleCard data={joyData} onViewSpecs={handleViewSpecs} />
                    <VehicleCard data={sailData} onViewSpecs={handleViewSpecs} /> 
                </div>
                
                <p style={{ textAlign: "center", marginTop: "40px", fontSize: "0.85em", color: TEXT_MUTED, paddingBottom: "20px" }}>
                    
                </p>
            </>
        );
    }

    return (
        <div style={{ backgroundColor: BACKGROUND_LIGHT, minHeight: "100vh", fontFamily: "Roboto, Arial, sans-serif" }}>
            <Header />
            {renderContent()}
            <Footer />
        </div>
    );
}