# HAM10000 dataset has 7 classes of skin diseases
# This maps each class to user-friendly diagnosis info

DISEASE_CLASSES = [
    "akiec",  # Actinic Keratoses and Intraepithelial Carcinoma
    "bcc",    # Basal Cell Carcinoma
    "bkl",    # Benign Keratosis-like Lesions
    "df",     # Dermatofibroma
    "mel",    # Melanoma
    "nv",     # Melanocytic Nevi
    "vasc",   # Vascular Lesions
]

DISEASE_INFO = {
    "akiec": {
        "condition": "Actinic Keratosis",
        "severity": "Moderate to High",
        "description": (
            "Actinic keratosis is a rough, scaly patch on the skin caused by years of sun exposure. "
            "It is considered a precancerous condition that can potentially develop into squamous cell "
            "carcinoma if left untreated. Early detection and treatment are important."
        ),
        "treatments": [
            "Apply prescribed topical treatments such as fluorouracil (5-FU) or imiquimod cream",
            "Cryotherapy (freezing) may be recommended by your dermatologist",
            "Use broad-spectrum SPF 30+ sunscreen daily and reapply every 2 hours outdoors",
            "Wear protective clothing and avoid peak sun hours (10 AM - 4 PM)",
            "Schedule regular skin checkups with a dermatologist every 6-12 months",
        ],
    },
    "bcc": {
        "condition": "Basal Cell Carcinoma",
        "severity": "High",
        "description": (
            "Basal cell carcinoma is the most common type of skin cancer. It typically appears as a "
            "slightly transparent bump on sun-exposed skin such as the head and neck. While it rarely "
            "spreads to other parts of the body, it can cause significant local damage if not treated promptly."
        ),
        "treatments": [
            "Consult a dermatologist or oncologist immediately for a professional biopsy",
            "Surgical excision or Mohs surgery may be recommended for removal",
            "Topical treatments like imiquimod may be used for superficial cases",
            "Protect skin from further UV damage with high-SPF sunscreen and protective clothing",
            "Follow up regularly with your doctor to monitor for recurrence",
        ],
    },
    "bkl": {
        "condition": "Benign Keratosis (Seborrheic Keratosis)",
        "severity": "Low",
        "description": (
            "Seborrheic keratosis is a common, harmless, noncancerous skin growth. These growths appear "
            "as waxy, brown, black, or tan patches and are often found on the face, chest, shoulders, or "
            "back. They do not require treatment unless they become irritated or are cosmetically bothersome."
        ),
        "treatments": [
            "No treatment is medically necessary as these are benign growths",
            "If irritated or cosmetically bothersome, consult a dermatologist for removal options",
            "Cryotherapy or curettage can be used for removal if desired",
            "Avoid scratching or picking at the growths to prevent irritation",
            "Monitor for any changes in size, color, or shape and report to your doctor",
        ],
    },
    "df": {
        "condition": "Dermatofibroma",
        "severity": "Low",
        "description": (
            "Dermatofibroma is a common, benign skin nodule that usually appears on the legs. It is a "
            "small, firm bump that may be pink, brown, or red. These are harmless and typically result "
            "from minor injuries like insect bites or small puncture wounds."
        ),
        "treatments": [
            "No treatment is typically required as dermatofibromas are benign",
            "If painful or bothersome, surgical excision can be considered",
            "Cryotherapy may help flatten the nodule if desired",
            "Avoid irritating the area with tight clothing or frequent scratching",
            "Consult a dermatologist if the lesion changes in appearance or becomes painful",
        ],
    },
    "mel": {
        "condition": "Melanoma",
        "severity": "Very High",
        "description": (
            "Melanoma is the most serious type of skin cancer. It develops in melanocytes, the cells "
            "that give skin its color. Melanoma can spread rapidly to other organs if not caught early. "
            "Early detection is critical for successful treatment. Please seek immediate medical attention."
        ),
        "treatments": [
            "URGENT: Consult a dermatologist or oncologist immediately for professional evaluation",
            "A biopsy will be needed to confirm the diagnosis and determine the stage",
            "Surgical removal is the primary treatment for early-stage melanoma",
            "Advanced cases may require immunotherapy, targeted therapy, or radiation",
            "Regular full-body skin exams and follow-ups are essential after treatment",
        ],
    },
    "nv": {
        "condition": "Melanocytic Nevus (Mole)",
        "severity": "Low",
        "description": (
            "A melanocytic nevus is a common mole — a benign growth of melanocytes. Most people have "
            "10 to 40 moles by adulthood. While most moles are harmless, it is important to monitor them "
            "for changes using the ABCDE rule (Asymmetry, Border, Color, Diameter, Evolving)."
        ),
        "treatments": [
            "No treatment needed for normal, stable moles",
            "Monitor for changes using the ABCDE rule (Asymmetry, Border, Color, Diameter, Evolving)",
            "Photograph moles periodically to track any changes over time",
            "Use sunscreen to protect moles from UV damage",
            "Consult a dermatologist if a mole changes in size, shape, color, or begins to itch or bleed",
        ],
    },
    "vasc": {
        "condition": "Vascular Lesion",
        "severity": "Low to Moderate",
        "description": (
            "Vascular lesions include conditions like cherry angiomas, pyogenic granulomas, and other "
            "blood vessel-related skin abnormalities. Most are benign and painless, though some may bleed "
            "if injured. Treatment is usually only needed for cosmetic reasons or if they cause discomfort."
        ),
        "treatments": [
            "Most vascular lesions are benign and do not require treatment",
            "Laser therapy can effectively treat cosmetically bothersome lesions",
            "Avoid trauma to the area to prevent bleeding",
            "Electrocautery or cryotherapy may be used for removal if needed",
            "Consult a dermatologist if the lesion grows rapidly, bleeds frequently, or causes pain",
        ],
    },
}
