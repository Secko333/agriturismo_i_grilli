export const getGreeting = () => {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) return "Il mattino ha l'oro in bocca tra i nostri ulivi.";
    if (hour >= 12 && hour < 18) return "Il sole scalda la terra di Maremma. Benvenuto.";
    if (hour >= 18 && hour < 22) return "Il tramonto scende su Baratti. Buona serata.";
    return "Il silenzio della notte è arrivato. Benvenuto ai Grilli.";
  };