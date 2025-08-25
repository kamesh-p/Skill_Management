"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  User,
  Brain,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  BookOpen,
  Target,
  Lightbulb,
  ArrowRight,
  Crown,
  Briefcase,
  X,
} from "lucide-react"

type UserRole = "employee" | "manager" | "senior-manager"

type Skill = {
  id: string
  name: string
  proficiency: "beginner" | "intermediate" | "advanced" | "expert"
  category: string
  dateAdded: string
}

type TeamMember = {
  id: string
  name: string
  role: string
  avatar: string
  skills: Skill[]
  email: string
  department: string
  benchStatus: "available" | "assigned" | "on-leave"
  lastWorkingDay?: string
  currentProject?: string
  availabilityDate?: string
}

type ProficiencyLevel = {
  level: "beginner" | "intermediate" | "advanced" | "expert"
  label: string
  value: number
  color: string
}

type AIRecommendation = {
  id: string
  type: "skill" | "resource" | "project"
  title: string
  description: string
  priority: "high" | "medium" | "low"
  category: string
  estimatedTime?: string
  reason: string
}

type ProjectRecommendation = {
  id: string
  projectName: string
  description: string
  recommendedMembers: {
    member: TeamMember
    matchScore: number
    relevantSkills: string[]
    role: string
  }[]
  requiredSkills: string[]
  priority: "high" | "medium" | "low"
}

type Project = {
  id: string
  name: string
  description: string
  status: "planning" | "active" | "on-hold" | "completed"
  priority: "high" | "medium" | "low"
  startDate: string
  endDate: string
  requiredSkills: string[]
  estimatedHours: number
  assignedResources: string[] // Team member IDs
  createdDate: string
}

const proficiencyLevels: ProficiencyLevel[] = [
  { level: "beginner", label: "Beginner", value: 25, color: "bg-red-500" },
  { level: "intermediate", label: "Intermediate", value: 50, color: "bg-yellow-500" },
  { level: "advanced", label: "Advanced", value: 75, color: "bg-blue-500" },
  { level: "expert", label: "Expert", value: 100, color: "bg-green-500" },
]

const skillCategories = [
  "Technical",
  "Leadership",
  "Communication",
  "Design",
  "Analytics",
  "Project Management",
  "Other",
]

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Senior Frontend Developer",
    avatar: "/professional-woman-developer.png",
    email: "sarah.chen@company.com",
    department: "Engineering",
    benchStatus: "assigned",
    currentProject: "E-commerce Platform",
    availabilityDate: "2024-04-15",
    skills: [
      { id: "1", name: "React", proficiency: "expert", category: "Technical", dateAdded: "2024-01-15" },
      { id: "2", name: "TypeScript", proficiency: "advanced", category: "Technical", dateAdded: "2024-01-20" },
      { id: "3", name: "Team Leadership", proficiency: "beginner", category: "Leadership", dateAdded: "2024-02-01" },
      { id: "4", name: "UI/UX Design", proficiency: "expert", category: "Design", dateAdded: "2024-01-25" },
    ],
  },
  {
    id: "2",
    name: "Marcus Johnson",
    role: "Backend Developer",
    avatar: "/professional-man-developer.png",
    email: "marcus.johnson@company.com",
    department: "Engineering",
    benchStatus: "available",
    lastWorkingDay: "2024-03-20",
    skills: [
      { id: "5", name: "Node.js", proficiency: "expert", category: "Technical", dateAdded: "2024-01-10" },
      { id: "6", name: "Python", proficiency: "advanced", category: "Technical", dateAdded: "2024-01-12" },
      { id: "7", name: "Database Design", proficiency: "expert", category: "Technical", dateAdded: "2024-01-18" },
      { id: "8", name: "API Development", proficiency: "advanced", category: "Technical", dateAdded: "2024-01-22" },
    ],
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Product Designer",
    avatar: "/professional-woman-designer.png",
    email: "emily.rodriguez@company.com",
    department: "Design",
    benchStatus: "assigned",
    currentProject: "Mobile App Redesign",
    availabilityDate: "2024-05-01",
    skills: [
      { id: "9", name: "Figma", proficiency: "expert", category: "Design", dateAdded: "2024-01-08" },
      { id: "10", name: "User Research", proficiency: "advanced", category: "Design", dateAdded: "2024-01-14" },
      { id: "11", name: "Prototyping", proficiency: "expert", category: "Design", dateAdded: "2024-01-16" },
      { id: "12", name: "Design Systems", proficiency: "intermediate", category: "Design", dateAdded: "2024-02-05" },
    ],
  },
  {
    id: "4",
    name: "David Kim",
    role: "Junior Developer",
    avatar: "/professional-man-junior-developer.png",
    email: "david.kim@company.com",
    department: "Engineering",
    benchStatus: "available",
    lastWorkingDay: "2024-03-15",
    skills: [
      { id: "13", name: "JavaScript", proficiency: "intermediate", category: "Technical", dateAdded: "2024-02-01" },
      { id: "14", name: "React", proficiency: "beginner", category: "Technical", dateAdded: "2024-02-10" },
      { id: "15", name: "CSS", proficiency: "intermediate", category: "Technical", dateAdded: "2024-02-05" },
    ],
  },
  {
    id: "5",
    name: "Lisa Thompson",
    role: "Project Manager",
    avatar: "/professional-woman-project-manager.png",
    email: "lisa.thompson@company.com",
    department: "Operations",
    benchStatus: "assigned",
    currentProject: "Digital Transformation",
    availabilityDate: "2024-04-30",
    skills: [
      {
        id: "16",
        name: "Agile Methodology",
        proficiency: "expert",
        category: "Project Management",
        dateAdded: "2024-01-05",
      },
      { id: "17", name: "Team Leadership", proficiency: "advanced", category: "Leadership", dateAdded: "2024-01-08" },
      {
        id: "18",
        name: "Stakeholder Management",
        proficiency: "expert",
        category: "Communication",
        dateAdded: "2024-01-12",
      },
      {
        id: "19",
        name: "Risk Management",
        proficiency: "advanced",
        category: "Project Management",
        dateAdded: "2024-01-20",
      },
    ],
  },
]

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Mobile App Development",
    description: "New customer-facing mobile application with React Native and modern UI/UX design",
    status: "planning",
    priority: "high",
    startDate: "2024-04-01",
    endDate: "2024-07-15",
    requiredSkills: ["React", "React Native", "JavaScript", "UI/UX Design", "Mobile Development"],
    estimatedHours: 1200,
    assignedResources: [],
    createdDate: "2024-03-15",
  },
  {
    id: "2",
    name: "API Modernization",
    description: "Refactor legacy APIs and implement new microservices architecture with improved performance",
    status: "active",
    priority: "medium",
    startDate: "2024-03-20",
    endDate: "2024-06-30",
    requiredSkills: ["Node.js", "API Development", "Database Design", "Python", "Microservices"],
    estimatedHours: 800,
    assignedResources: ["2"],
    createdDate: "2024-03-01",
  },
  {
    id: "3",
    name: "Design System Implementation",
    description: "Create and implement comprehensive design system across all products and platforms",
    status: "planning",
    priority: "medium",
    startDate: "2024-05-01",
    endDate: "2024-08-15",
    requiredSkills: ["Design Systems", "Figma", "UI/UX Design", "Prototyping", "React"],
    estimatedHours: 600,
    assignedResources: [],
    createdDate: "2024-03-10",
  },
]

const generateEmployeeRecommendations = (userSkills: Skill[]): AIRecommendation[] => {
  const recommendations: AIRecommendation[] = []

  // Skill progression recommendations
  const beginnerSkills = userSkills.filter((s) => s.proficiency === "beginner")
  beginnerSkills.forEach((skill) => {
    recommendations.push({
      id: `skill-${skill.id}`,
      type: "skill",
      title: `Advance your ${skill.name} skills`,
      description: `Move from beginner to intermediate level in ${skill.name}`,
      priority: "high",
      category: skill.category,
      estimatedTime: "2-3 months",
      reason: "You have foundational knowledge - time to build expertise",
    })
  })

  // Complementary skill recommendations based on existing skills
  const hasReact = userSkills.some((s) => s.name === "React")
  const hasTypeScript = userSkills.some((s) => s.name === "TypeScript")
  const hasDesign = userSkills.some((s) => s.category === "Design")

  if (hasReact && !hasTypeScript) {
    recommendations.push({
      id: "comp-typescript",
      type: "skill",
      title: "Learn TypeScript",
      description: "Enhance your React development with type safety",
      priority: "high",
      category: "Technical",
      estimatedTime: "1-2 months",
      reason: "Perfect complement to your React expertise",
    })
  }

  if (hasDesign && !userSkills.some((s) => s.name === "Prototyping")) {
    recommendations.push({
      id: "comp-prototyping",
      type: "skill",
      title: "Learn Prototyping",
      description: "Create interactive prototypes to validate designs",
      priority: "medium",
      category: "Design",
      estimatedTime: "3-4 weeks",
      reason: "Essential skill for modern design workflows",
    })
  }

  // Learning resource recommendations
  recommendations.push({
    id: "resource-1",
    type: "resource",
    title: "Advanced React Patterns Course",
    description: "Master advanced React concepts and patterns",
    priority: "medium",
    category: "Technical",
    estimatedTime: "6 weeks",
    reason: "Build on your existing React knowledge",
  })

  recommendations.push({
    id: "resource-2",
    type: "resource",
    title: "Leadership Fundamentals Workshop",
    description: "Develop essential leadership and communication skills",
    priority: "low",
    category: "Leadership",
    estimatedTime: "2 days",
    reason: "Prepare for senior roles and team collaboration",
  })

  return recommendations.slice(0, 4) // Return top 4 recommendations
}

const generateProjectRecommendations = (teamMembers: TeamMember[]): ProjectRecommendation[] => {
  return [
    {
      id: "proj-1",
      projectName: "Mobile App Development",
      description: "New customer-facing mobile application with React Native",
      requiredSkills: ["React", "JavaScript", "Mobile Development", "UI/UX Design"],
      priority: "high",
      recommendedMembers: [
        {
          member: teamMembers[0], // Sarah Chen
          matchScore: 85,
          relevantSkills: ["React", "UI/UX Design"],
          role: "Lead Frontend Developer",
        },
        {
          member: teamMembers[3], // David Kim
          matchScore: 60,
          relevantSkills: ["React", "JavaScript"],
          role: "Junior Developer",
        },
      ],
    },
    {
      id: "proj-2",
      projectName: "API Modernization",
      description: "Refactor legacy APIs and implement new microservices architecture",
      requiredSkills: ["Node.js", "API Development", "Database Design", "Python"],
      priority: "medium",
      recommendedMembers: [
        {
          member: teamMembers[1], // Marcus Johnson
          matchScore: 95,
          relevantSkills: ["Node.js", "API Development", "Database Design", "Python"],
          role: "Lead Backend Developer",
        },
      ],
    },
    {
      id: "proj-3",
      projectName: "Design System Implementation",
      description: "Create and implement comprehensive design system across products",
      requiredSkills: ["Design Systems", "Figma", "UI/UX Design", "Prototyping"],
      priority: "medium",
      recommendedMembers: [
        {
          member: teamMembers[2], // Emily Rodriguez
          matchScore: 90,
          relevantSkills: ["Figma", "Design Systems", "Prototyping"],
          role: "Lead Designer",
        },
        {
          member: teamMembers[0], // Sarah Chen
          matchScore: 70,
          relevantSkills: ["UI/UX Design"],
          role: "Frontend Implementation",
        },
      ],
    },
  ]
}

export default function SkillManagementApp() {
  const [currentRole, setCurrentRole] = useState<UserRole>("employee")

  const toggleRole = () => {
    if (currentRole === "employee") {
      setCurrentRole("manager")
    } else if (currentRole === "manager") {
      setCurrentRole("senior-manager")
    } else {
      setCurrentRole("employee")
    }
  }

  const getRoleDisplay = (role: UserRole) => {
    switch (role) {
      case "employee":
        return { icon: User, label: "Employee View" }
      case "manager":
        return { icon: Users, label: "Manager View" }
      case "senior-manager":
        return { icon: Crown, label: "Senior Manager View" }
    }
  }

  const getNextRole = (role: UserRole) => {
    switch (role) {
      case "employee":
        return "Manager"
      case "manager":
        return "Senior Manager"
      case "senior-manager":
        return "Employee"
    }
  }

  const roleDisplay = getRoleDisplay(currentRole)

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Role Toggle */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground">SkillSync</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Badge variant="default">
                  <roleDisplay.icon className="h-3 w-3 mr-1" />
                  {roleDisplay.label}
                </Badge>
                <Button onClick={toggleRole} variant="outline" size="sm">
                  Switch to {getNextRole(currentRole)}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentRole === "employee" && <EmployeeView />}
        {currentRole === "manager" && <ManagerView />}
        {currentRole === "senior-manager" && <SeniorManagerView />}
      </main>
    </div>
  )
}

function EmployeeView() {
  const [skills, setSkills] = useState<Skill[]>([
    {
      id: "1",
      name: "React",
      proficiency: "advanced",
      category: "Technical",
      dateAdded: "2024-01-15",
    },
    {
      id: "2",
      name: "TypeScript",
      proficiency: "intermediate",
      category: "Technical",
      dateAdded: "2024-02-01",
    },
    {
      id: "3",
      name: "Team Leadership",
      proficiency: "beginner",
      category: "Leadership",
      dateAdded: "2024-02-10",
    },
    {
      id: "4",
      name: "UI/UX Design",
      proficiency: "expert",
      category: "Design",
      dateAdded: "2024-01-20",
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [newSkill, setNewSkill] = useState({
    name: "",
    proficiency: "beginner" as const,
    category: "Technical",
  })

  const aiRecommendations = generateEmployeeRecommendations(skills)

  const addSkill = () => {
    if (newSkill.name.trim()) {
      const skill: Skill = {
        id: Date.now().toString(),
        name: newSkill.name.trim(),
        proficiency: newSkill.proficiency,
        category: newSkill.category,
        dateAdded: new Date().toISOString().split("T")[0],
      }
      setSkills([...skills, skill])
      setNewSkill({ name: "", proficiency: "beginner", category: "Technical" })
      setIsAddDialogOpen(false)
    }
  }

  const updateSkill = (updatedSkill: Skill) => {
    setSkills(skills.map((skill) => (skill.id === updatedSkill.id ? updatedSkill : skill)))
    setEditingSkill(null)
  }

  const deleteSkill = (skillId: string) => {
    setSkills(skills.filter((skill) => skill.id !== skillId))
  }

  const getProficiencyInfo = (level: string) => {
    return proficiencyLevels.find((p) => p.level === level) || proficiencyLevels[0]
  }

  const expertSkills = skills.filter((skill) => skill.proficiency === "expert").length
  const totalSkills = skills.length

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif font-bold text-foreground">Welcome to Your Skill Dashboard</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Track your professional skills, discover growth opportunities, and receive personalized recommendations to
          advance your career.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Skills</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSkills}</div>
            <p className="text-xs text-muted-foreground">
              Across {new Set(skills.map((s) => s.category)).size} categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expert Level</CardTitle>
            <Badge variant="secondary">Advanced</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expertSkills}</div>
            <p className="text-xs text-muted-foreground">Skills at expert level</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Goals</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aiRecommendations.length}</div>
            <p className="text-xs text-muted-foreground">AI-generated recommendations</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Skills Header with Add Button */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif font-bold text-foreground">My Skills</h3>
            <p className="text-muted-foreground">Manage and track your professional skills</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Skill
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Skill</DialogTitle>
                <DialogDescription>
                  Add a new skill to your professional profile with your current proficiency level.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="skill-name">Skill Name</Label>
                  <Input
                    id="skill-name"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                    placeholder="e.g., React, Project Management, Public Speaking"
                  />
                </div>
                <div>
                  <Label htmlFor="skill-category">Category</Label>
                  <Select
                    value={newSkill.category}
                    onValueChange={(value) => setNewSkill({ ...newSkill, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {skillCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="skill-proficiency">Proficiency Level</Label>
                  <Select
                    value={newSkill.proficiency}
                    onValueChange={(value: any) => setNewSkill({ ...newSkill, proficiency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {proficiencyLevels.map((level) => (
                        <SelectItem key={level.level} value={level.level}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={addSkill}>Add Skill</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => {
            const proficiencyInfo = getProficiencyInfo(skill.proficiency)
            return (
              <Card key={skill.id} className="relative group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {skill.category}
                      </Badge>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="ghost" onClick={() => setEditingSkill(skill)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => deleteSkill(skill.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Proficiency</span>
                      <Badge variant={skill.proficiency === "expert" ? "default" : "secondary"}>
                        {proficiencyInfo.label}
                      </Badge>
                    </div>
                    <Progress value={proficiencyInfo.value} className="h-2" />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Added {new Date(skill.dateAdded).toLocaleDateString()}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Edit Skill Dialog */}
        {editingSkill && (
          <Dialog open={!!editingSkill} onOpenChange={() => setEditingSkill(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Skill</DialogTitle>
                <DialogDescription>Update your skill information and proficiency level.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-skill-name">Skill Name</Label>
                  <Input
                    id="edit-skill-name"
                    value={editingSkill.name}
                    onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-skill-category">Category</Label>
                  <Select
                    value={editingSkill.category}
                    onValueChange={(value) => setEditingSkill({ ...editingSkill, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {skillCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-skill-proficiency">Proficiency Level</Label>
                  <Select
                    value={editingSkill.proficiency}
                    onValueChange={(value: any) => setEditingSkill({ ...editingSkill, proficiency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {proficiencyLevels.map((level) => (
                        <SelectItem key={level.level} value={level.level}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingSkill(null)}>
                  Cancel
                </Button>
                <Button onClick={() => updateSkill(editingSkill)}>Update Skill</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Recommendations
            </CardTitle>
            <CardDescription>Personalized learning suggestions based on your skills and career goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiRecommendations.map((recommendation) => (
              <div
                key={recommendation.id}
                className="p-4 border rounded-lg space-y-3 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {recommendation.type === "skill" && <Target className="h-4 w-4 text-primary" />}
                    {recommendation.type === "resource" && <BookOpen className="h-4 w-4 text-secondary" />}
                    {recommendation.type === "project" && <Lightbulb className="h-4 w-4 text-accent" />}
                    <h4 className="font-medium">{recommendation.title}</h4>
                  </div>
                  <Badge
                    variant={
                      recommendation.priority === "high"
                        ? "default"
                        : recommendation.priority === "medium"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {recommendation.priority}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">
                      <Badge variant="outline" className="text-xs">
                        {recommendation.category}
                      </Badge>
                    </span>
                    {recommendation.estimatedTime && (
                      <span className="text-muted-foreground">⏱️ {recommendation.estimatedTime}</span>
                    )}
                  </div>
                  <Button size="sm" variant="ghost" className="h-auto p-1">
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
                <div className="text-xs text-muted-foreground italic">💡 {recommendation.reason}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ManagerView() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  const totalTeamMembers = mockTeamMembers.length
  const totalSkills = mockTeamMembers.reduce((acc, member) => acc + member.skills.length, 0)
  const expertSkills = mockTeamMembers.reduce(
    (acc, member) => acc + member.skills.filter((skill) => skill.proficiency === "expert").length,
    0,
  )
  const skillGaps = 3 // Mock data for skill gaps
  const aiMatches = 12 // Mock data for AI matches

  const projectRecommendations = generateProjectRecommendations(mockTeamMembers)

  const skillsByCategory = mockTeamMembers.reduce(
    (acc, member) => {
      member.skills.forEach((skill) => {
        acc[skill.category] = (acc[skill.category] || 0) + 1
      })
      return acc
    },
    {} as Record<string, number>,
  )

  const getProficiencyInfo = (level: string) => {
    return proficiencyLevels.find((p) => p.level === level) || proficiencyLevels[0]
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif font-bold text-foreground">Team Skill Management</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Oversee your team's capabilities, identify skill gaps, and leverage AI insights to optimize team development
          and project assignments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTeamMembers}</div>
            <p className="text-xs text-muted-foreground">Active team members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Skills</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSkills}</div>
            <p className="text-xs text-muted-foreground">Across all team members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expert Skills</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expertSkills}</div>
            <p className="text-xs text-muted-foreground">Expert-level skills</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skill Gaps</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{skillGaps}</div>
            <p className="text-xs text-muted-foreground">Identified skill gaps</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Matches</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aiMatches}</div>
            <p className="text-xs text-muted-foreground">AI-powered matches for projects</p>
          </CardContent>
        </Card>
      </div>

      {/* Project Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Project Recommendations</CardTitle>
          <CardDescription>AI-generated project suggestions based on team skills</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projectRecommendations.map((recommendation) => (
              <div
                key={recommendation.id}
                className="p-4 border rounded-lg space-y-3 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-accent" />
                    <h4 className="font-medium">{recommendation.projectName}</h4>
                  </div>
                  <Badge
                    variant={
                      recommendation.priority === "high"
                        ? "default"
                        : recommendation.priority === "medium"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {recommendation.priority}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                <div className="flex flex-wrap gap-2">
                  {recommendation.requiredSkills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  Recommended Members: {recommendation.recommendedMembers.length}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const SeniorManagerView = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "E-commerce Platform Redesign",
      status: "Planning",
      startDate: "2024-02-01",
      endDate: "2024-05-15",
      requiredSkills: ["React", "TypeScript", "UI/UX Design"],
      assignedResources: 3,
      requiredResources: 5,
    },
    {
      id: 2,
      name: "Mobile App Development",
      status: "In Progress",
      startDate: "2024-01-15",
      endDate: "2024-04-30",
      requiredSkills: ["React Native", "Node.js", "MongoDB"],
      assignedResources: 4,
      requiredResources: 4,
    },
  ])

  const [newProject, setNewProject] = useState({
    name: "",
    startDate: "",
    endDate: "",
    requiredSkills: "",
    requiredResources: 1,
  })

  const [showAddProject, setShowAddProject] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [showAssignedResources, setShowAssignedResources] = useState(false)

  const getAssignedResources = (projectId) => {
    const assignedResourcesData = {
      1: [
        {
          id: 4,
          name: "John Smith",
          role: "Senior React Developer",
          status: "Assigned",
          currentProject: "E-commerce Platform Redesign",
          releaseDate: "2024-05-15",
          availability: "Will be released on project completion",
          skills: [
            { name: "React", level: 92 },
            { name: "TypeScript", level: 88 },
            { name: "Redux", level: 85 },
          ],
          avatar: "/professional-man-developer.png",
        },
        {
          id: 5,
          name: "Emma Johnson",
          role: "UI/UX Designer",
          status: "Assigned",
          currentProject: "E-commerce Platform Redesign",
          releaseDate: "2024-04-30",
          availability: "Available 2 weeks before project end",
          skills: [
            { name: "UI/UX Design", level: 94 },
            { name: "Figma", level: 90 },
            { name: "Prototyping", level: 87 },
          ],
          avatar: "/professional-woman-designer.png",
        },
        {
          id: 6,
          name: "David Kim",
          role: "Backend Developer",
          status: "Bench",
          currentProject: "None",
          releaseDate: "Available Now",
          availability: "Ready to start immediately",
          skills: [
            { name: "Node.js", level: 89 },
            { name: "TypeScript", level: 86 },
            { name: "PostgreSQL", level: 83 },
          ],
          avatar: "/professional-man-junior-developer.png",
        },
      ],
      2: [
        {
          id: 7,
          name: "Maria Garcia",
          role: "Mobile Developer",
          status: "Assigned",
          currentProject: "Mobile App Development",
          releaseDate: "2024-04-30",
          availability: "Will be released on project completion",
          skills: [
            { name: "React Native", level: 91 },
            { name: "JavaScript", level: 88 },
            { name: "iOS Development", level: 85 },
          ],
          avatar: "/professional-woman-project-manager.png",
        },
        {
          id: 8,
          name: "Alex Chen",
          role: "Full Stack Developer",
          status: "Assigned",
          currentProject: "Mobile App Development",
          releaseDate: "2024-04-15",
          availability: "Available 2 weeks before project end",
          skills: [
            { name: "Node.js", level: 90 },
            { name: "MongoDB", level: 87 },
            { name: "React Native", level: 84 },
          ],
          avatar: "/professional-man-developer.png",
        },
        {
          id: 9,
          name: "Sophie Wilson",
          role: "QA Engineer",
          status: "Bench",
          currentProject: "None",
          releaseDate: "Available Now",
          availability: "Ready to start immediately",
          skills: [
            { name: "Testing", level: 92 },
            { name: "Automation", level: 88 },
            { name: "Mobile Testing", level: 85 },
          ],
          avatar: "/professional-woman-developer.png",
        },
        {
          id: 10,
          name: "Ryan Taylor",
          role: "DevOps Engineer",
          status: "Assigned",
          currentProject: "Mobile App Development",
          releaseDate: "2024-04-30",
          availability: "Will be released on project completion",
          skills: [
            { name: "AWS", level: 89 },
            { name: "Docker", level: 86 },
            { name: "CI/CD", level: 84 },
          ],
          avatar: "/professional-man-junior-developer.png",
        },
      ],
    }
    return assignedResourcesData[projectId] || []
  }

  const handleAssignedResourcesClick = (project) => {
    setSelectedProject(project)
    setShowAssignedResources(true)
  }

  const availableResources = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Senior Developer",
      status: "Bench",
      lastWorkingDay: "2024-01-10",
      benchDays: 15,
      skills: [
        { name: "React", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Node.js", level: 80 },
      ],
      avatar: "/professional-woman-developer.png",
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      role: "Full Stack Developer",
      status: "Available",
      lastWorkingDay: "2024-01-20",
      benchDays: 5,
      skills: [
        { name: "Python", level: 88 },
        { name: "Django", level: 85 },
        { name: "PostgreSQL", level: 82 },
      ],
      avatar: "/professional-man-developer.png",
    },
    {
      id: 3,
      name: "Lisa Wang",
      role: "UI/UX Designer",
      status: "Bench",
      lastWorkingDay: "2024-01-05",
      benchDays: 20,
      skills: [
        { name: "Figma", level: 95 },
        { name: "UI/UX Design", level: 92 },
        { name: "Prototyping", level: 88 },
      ],
      avatar: "/professional-woman-designer.png",
    },
  ]

  const handleAddProject = () => {
    if (newProject.name && newProject.startDate && newProject.endDate) {
      const project = {
        id: projects.length + 1,
        ...newProject,
        requiredSkills: newProject.requiredSkills.split(",").map((skill) => skill.trim()),
        status: "Planning",
        assignedResources: 0,
      }
      setProjects([...projects, project])
      setNewProject({
        name: "",
        startDate: "",
        endDate: "",
        requiredSkills: "",
        requiredResources: 1,
      })
      setShowAddProject(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Senior Manager Dashboard</h2>
          <p className="text-gray-600">Manage projects and track bench resources</p>
        </div>
        <Button onClick={() => setShowAddProject(true)} className="bg-cyan-600 hover:bg-cyan-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {/* Bench Resources Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-600" />
            Bench Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {availableResources.map((resource) => (
              <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <img
                    src={resource.avatar || "/placeholder.svg"}
                    alt={resource.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{resource.name}</h4>
                    <p className="text-sm text-gray-600">{resource.role}</p>
                    <div className="flex gap-2 mt-1">
                      {resource.skills.slice(0, 3).map((skill) => (
                        <span key={skill.name} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        resource.status === "Bench" ? "bg-orange-100 text-orange-800" : "bg-green-100 text-green-800"
                      }`}
                    >
                      {resource.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">Last worked: {resource.lastWorkingDay}</p>
                  <p className="text-sm text-gray-600">Bench days: {resource.benchDays}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Projects Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-600" />
            Projects
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {projects.map((project) => (
              <div key={project.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">{project.name}</h4>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      project.status === "Planning" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                  <div>Start: {project.startDate}</div>
                  <div>End: {project.endDate}</div>
                  <div>
                    Assigned:{" "}
                    <button
                      onClick={() => handleAssignedResourcesClick(project)}
                      className="text-cyan-600 hover:text-cyan-800 underline font-medium"
                    >
                      {project.assignedResources}
                    </button>
                  </div>
                  <div>Required: {project.requiredResources}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.requiredSkills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-cyan-100 text-cyan-800 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {showAssignedResources && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Assigned Resources - {selectedProject.name}</h3>
              <Button onClick={() => setShowAssignedResources(false)} variant="outline" size="sm">
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {getAssignedResources(selectedProject.id).map((resource) => (
                <div key={resource.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={resource.avatar || "/placeholder.svg"}
                        alt={resource.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold">{resource.name}</h4>
                        <p className="text-sm text-gray-600">{resource.role}</p>
                        <div className="flex gap-2 mt-2">
                          {resource.skills.slice(0, 3).map((skill) => (
                            <span key={skill.name} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {skill.name} ({skill.level}%)
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            resource.status === "Bench" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {resource.status}
                        </span>
                      </div>

                      <div className="text-sm space-y-1">
                        <p className="text-gray-600">
                          <span className="font-medium">Current Project:</span> {resource.currentProject}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">Release Date:</span> {resource.releaseDate}
                        </p>
                        <p className={`text-sm ${resource.status === "Bench" ? "text-green-600" : "text-blue-600"}`}>
                          {resource.availability}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">Resource Summary</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Total Assigned:</span>
                  <span className="ml-2 font-medium">{getAssignedResources(selectedProject.id).length}</span>
                </div>
                <div>
                  <span className="text-gray-600">Available Now:</span>
                  <span className="ml-2 font-medium text-green-600">
                    {getAssignedResources(selectedProject.id).filter((r) => r.status === "Bench").length}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Currently Assigned:</span>
                  <span className="ml-2 font-medium text-blue-600">
                    {getAssignedResources(selectedProject.id).filter((r) => r.status === "Assigned").length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Dialog */}
      {showAddProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Project</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Project Name</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="w-full p-2 border rounded-md"
                  placeholder="Enter project name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input
                    type="date"
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({ ...newProject, endDate: e.target.value })}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Required Skills</label>
                <input
                  type="text"
                  value={newProject.requiredSkills}
                  onChange={(e) => setNewProject({ ...newProject, requiredSkills: e.target.value })}
                  className="w-full p-2 border rounded-md"
                  placeholder="React, TypeScript, Node.js (comma separated)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Required Resources</label>
                <input
                  type="number"
                  min="1"
                  value={newProject.requiredResources}
                  onChange={(e) => setNewProject({ ...newProject, requiredResources: Number.parseInt(e.target.value) })}
                  className="w-full p-2 border rounded-md"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={handleAddProject} className="flex-1 bg-cyan-600 hover:bg-cyan-700">
                Add Project
              </Button>
              <Button onClick={() => setShowAddProject(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
