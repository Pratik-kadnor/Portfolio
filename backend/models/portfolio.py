from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Skill(BaseModel):
    name: str
    level: int

class Project(BaseModel):
    id: int
    title: str
    subtitle: str
    description: str
    techStack: List[str]
    features: List[str]
    liveUrl: Optional[str] = None
    githubUrl: Optional[str] = None

class Education(BaseModel):
    id: int
    degree: str
    specialization: str
    institution: str
    duration: str
    score: str
    scoreType: str
    board: Optional[str] = None
    coursework: Optional[List[str]] = None

class Certification(BaseModel):
    id: int
    title: str
    issuer: str
    keySkills: List[str]

class PersonalInfo(BaseModel):
    name: str
    title: str
    location: str
    email: str
    github: str
    linkedin: str
    photo: str
    resumeUrl: str

class About(BaseModel):
    intro: str
    highlights: List[str]

class Skills(BaseModel):
    programming: List[Skill]
    coreCS: List[Skill]
    frontend: List[Skill]
    backend: List[Skill]
    databases: List[Skill]
    tools: List[Skill]

class PortfolioData(BaseModel):
    personal: PersonalInfo
    about: About
    skills: Skills
    projects: List[Project]
    education: List[Education]
    certifications: List[Certification]
