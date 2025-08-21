// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-21T18:45:48.776Z
// Section: about
// Category: about
// Template ID: about-c001
// Page: About
// Component: About

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Briefcase,
  Compass
} from "lucide-react"

export default function AboutAcme() {
  const values = [
    {
      icon: Target,
      title: "Client-Centric Approach",
      description: "At Acme Consulting, we put our clients' needs first, tailoring our solutions to help them achieve their unique business goals."
    },
    {
      icon: Briefcase,
      title: "Industry Expertise",
      description: "With deep experience in the manufacturing sector, we understand the challenges our clients face and how to overcome them."
    },
    {
      icon: Compass,
      title: "Strategic Guidance",
      description: "We don't just implement technology – we provide strategic insights to help our clients navigate the complex world of SAP and business optimization."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "From our headquarters in Silicon Valley, we serve clients around the world, bringing innovative solutions to manufacturing leaders in over 25 countries."
    }
  ]

  const stats = [
    { value: "10+", label: "Years in Business", icon: Award },
    { value: "500+", label: "Satisfied Clients", icon: Users },
    { value: "99.9%", label: "Client Retention", icon: TrendingUp },
    { value: "25+", label: "Countries Served", icon: Globe }
  ]

  const team = [
    {
      name: "John Doe",
      role: "CEO & Co-Founder",
      image: "JD",
      bio: "Former VP of Manufacturing at Acme Industries. 20+ years of experience optimizing SAP systems."
    },
    {
      name: "Jane Smith",
      role: "CTO & Co-Founder", 
      image: "JS",
      bio: "Ex-SAP consultant. Expert in ERP integration and business process automation."
    },
    {
      name: "Michael Johnson",
      role: "Head of Consulting",
      image: "MJ",
      bio: "Veteran manufacturing consultant with a track record of driving operational excellence."
    },
    {
      name: "Emily Chen",
      role: "Director of Client Success",
      image: "EC",
      bio: "Passionate about building long-term partnerships and delivering exceptional customer experiences."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Acme Consulting
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transforming Manufacturing
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              with SAP Expertise
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Acme Consulting is a leading provider of SAP consulting and business optimization services for manufacturing companies. 
            Our mission is to help our clients unlock the full potential of their SAP systems and drive operational excellence.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Acme Consulting was founded in 2012 by a team of seasoned manufacturing and SAP experts who saw an opportunity to 
                revolutionize the way companies approach their ERP systems and business processes.
              </p>
              <p>
                Frustrated by the complexity and rigidity of traditional SAP implementations, we set out to develop a more agile, 
                user-centric approach that would empower our clients to adapt and thrive in an ever-changing business landscape.
              </p>
              <p>
                Today, we're proud to have helped over 500 manufacturing companies around the world optimize their SAP systems and 
                streamline their operations, delivering tangible results and long-term value.
              </p>
            </div>
            <Button className="group">
              Learn More About Our History
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Acme Consulting has been a true partner in our journey to optimize our SAP systems and drive operational excellence."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- John Doe, CEO, Acme Industries</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Values</h3>
            <p className="text-muted-foreground">
              The principles that guide our work and our relationships with our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Team</h3>
            <p className="text-muted-foreground">
              The experienced professionals who drive Acme Consulting's success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View All Team Members
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Acme Consulting has been an invaluable partner in our SAP optimization journey. 
                Their expertise and client-centric approach have been instrumental in driving our operational efficiency."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  MD
                </div>
                <div className="text-left">
                  <div className="font-semibold">Michael Davis</div>
                  <div className="text-sm text-muted-foreground">CIO, Acme Manufacturing</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}