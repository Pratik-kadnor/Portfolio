import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Portfolio data from mock.js
portfolio_data = {
    "personal": {
        "name": "Pratik Shriram Kadnor",
        "title": "Software Developer | Full-Stack (MERN) Engineer",
        "location": "Pune, India",
        "email": "pratikkadnor30@gmail.com",
        "github": "https://github.com/Pratik-kadnor",
        "linkedin": "https://www.linkedin.com/in/pratik-kadnor/",
        "photo": "https://customer-assets.emergentagent.com/job_a5048651-2fff-4af9-a7e8-eaaf6e646de1/artifacts/cbzbk492_WhatsApp%20Image%202026-02-16%20at%208.32.25%20PM.jpeg",
        "resumeUrl": "https://customer-assets.emergentagent.com/job_dev-pratik-io/artifacts/fnfalg8p_Pratik_resume%20%284%29.pdf"
    },
    "about": {
        "intro": "I'm a passionate Software Developer specializing in full-stack MERN development with a strong foundation in Data Structures, Algorithms, and Object-Oriented Programming. Currently pursuing B.E. in Electronics & Telecommunication Engineering at Dr. D. Y. Patil Institute of Technology, I focus on building scalable, maintainable applications that solve real-world problems. My expertise lies in architecting robust backend systems and creating seamless user experiences.",
        "highlights": [
            "Strong foundation in DSA, OOP, and DBMS",
            "Experience with MERN stack development",
            "Focus on clean, scalable code",
            "Problem-solving mindset"
        ]
    },
    "skills": {
        "programming": [
            {"name": "C++", "level": 85},
            {"name": "Python", "level": 80},
            {"name": "JavaScript", "level": 90}
        ],
        "coreCS": [
            {"name": "Data Structures & Algorithms", "level": 85},
            {"name": "OOP", "level": 85},
            {"name": "DBMS", "level": 80},
            {"name": "Computer Networking", "level": 70}
        ],
        "frontend": [
            {"name": "React.js", "level": 90},
            {"name": "HTML5 & CSS", "level": 90},
            {"name": "Bootstrap", "level": 85}
        ],
        "backend": [
            {"name": "Node.js", "level": 85},
            {"name": "Express.js", "level": 85},
            {"name": "REST APIs", "level": 90}
        ],
        "databases": [
            {"name": "MongoDB", "level": 85},
            {"name": "MySQL", "level": 80},
            {"name": "SQL", "level": 80}
        ],
        "tools": [
            {"name": "Git & GitHub", "level": 90},
            {"name": "VS Code", "level": 95},
            {"name": "Postman", "level": 85}
        ]
    },
    "projects": [
        {
            "id": 1,
            "title": "NagarSeva",
            "subtitle": "MERN Stack Community Platform",
            "description": "A full-stack web application enabling community engagement and local issue resolution. Built with MongoDB, Express.js, React.js, and Node.js featuring JWT-based authentication, user profiles, and RESTful APIs with responsive UI deployed on Vercel.",
            "techStack": ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST API"],
            "features": [
                "JWT-based secure authentication system",
                "User profile management and authorization",
                "RESTful API architecture",
                "Responsive UI design",
                "Deployed frontend on Vercel"
            ],
            "liveUrl": "https://nagar-seva-green.vercel.app?_vercel_share=dTSwYQci9ltBxMVQgtvbcCRtKsfzmmhi",
            "githubUrl": None
        },
        {
            "id": 2,
            "title": "Real-Time AI Smart Interview Platform",
            "subtitle": "Full-Stack Interview Analysis System",
            "description": "An intelligent platform that analyzes student resumes and interview performance in real-time. Features advanced logic to identify skills, strengths, and areas for improvement, with a personalized dashboard for tracking interview history, scores, and progress metrics.",
            "techStack": ["React.js", "Node.js", "AI/ML", "MongoDB", "Express.js"],
            "features": [
                "Resume parsing and skill extraction",
                "Real-time interview performance analysis",
                "Personalized progress dashboard",
                "Interview history tracking",
                "Score-based improvement suggestions"
            ],
            "liveUrl": None,
            "githubUrl": None
        }
    ],
    "education": [
        {
            "id": 1,
            "degree": "Bachelor of Engineering",
            "specialization": "Electronics & Telecommunication Engineering",
            "institution": "Dr. D. Y. Patil Institute of Technology",
            "duration": "2023 – 2027",
            "score": "8.03 / 10",
            "scoreType": "CGPA",
            "coursework": [
                "Data Structures & Algorithms",
                "Database Management Systems",
                "Object-Oriented Programming",
                "Computer Networking",
                "Software Engineering"
            ]
        },
        {
            "id": 2,
            "degree": "12th",
            "specialization": "Science",
            "institution": "SMK Arts Commerce Science College, Girnare, Nashik",
            "board": "MSBSHSE",
            "duration": "2023",
            "score": "81.17 / 100",
            "scoreType": "Percentage"
        },
        {
            "id": 3,
            "degree": "10th",
            "specialization": "",
            "institution": "KRT High School Manmad, Manmad",
            "board": "MSBSHSE",
            "duration": "2021",
            "score": "94.20 / 100",
            "scoreType": "Percentage"
        }
    ],
    "certifications": [
        {
            "id": 1,
            "title": "Backend Development",
            "issuer": "Professional Certification",
            "keySkills": [
                "Node.js",
                "Express.js",
                "MongoDB",
                "API",
                "SQL",
                "DBMS",
                "Github",
                "REST",
                "Middleware",
                "PostgreSQL"
            ]
        },
        {
            "id": 2,
            "title": "Generative AI",
            "issuer": "AI & ML Certification",
            "keySkills": [
                "Natural Language Processing",
                "AI",
                "LLM (basics)",
                "Generative AI Fundamentals",
                "ChatGPT"
            ]
        }
    ]
}

async def seed_database():
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    try:
        # Delete existing portfolio data
        await db.portfolio_data.delete_many({})
        print("Cleared existing portfolio data")
        
        # Insert new portfolio data
        result = await db.portfolio_data.insert_one(portfolio_data)
        print(f"Portfolio data seeded successfully with ID: {result.inserted_id}")
        
    except Exception as e:
        print(f"Error seeding database: {str(e)}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
