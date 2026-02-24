import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket, Smartphone, Zap, Cloud, Code, Users, Shield, TrendingUp } from "lucide-react";

export function FinishLineSDK() {
  return (
    <div className="space-y-8 pb-8">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full">
          <span className="text-purple-400 text-sm font-medium">🚀 FinishLine Founders' ToolKit SDK</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold">
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            Everything You Need to Build Apps
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Build production-ready mobile apps with Expo - the full-stack React Native framework trusted by enterprises and startups worldwide.
        </p>

        <div className="flex flex-wrap gap-4 justify-center pt-4">
          <Button 
            size="lg" 
            className="bg-purple-600 hover:bg-purple-700 text-white"
            onClick={() => window.open('https://expo.dev/?hl=en-US', '_blank')}
          >
            <Rocket className="mr-2 h-5 w-5" />
            Get Started with Expo
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
            onClick={() => window.open('https://docs.expo.dev/', '_blank')}
          >
            <Code className="mr-2 h-5 w-5" />
            Read the Docs
          </Button>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-purple-500/50 bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur hover:border-purple-500/70 transition-all">
          <CardHeader>
            <Smartphone className="h-12 w-12 text-purple-400 mb-2" />
            <CardTitle className="text-xl">One Codebase, Every Platform</CardTitle>
            <CardDescription>
              Build for iOS, Android, and web from a single React Native codebase. Deploy everywhere without rewriting.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-pink-500/50 bg-gradient-to-br from-pink-500/10 to-pink-600/5 backdrop-blur hover:border-pink-500/70 transition-all">
          <CardHeader>
            <Zap className="h-12 w-12 text-pink-400 mb-2" />
            <CardTitle className="text-xl">100+ Production-Ready Libraries</CardTitle>
            <CardDescription>
              Camera, push notifications, deep links, maps, payments - everything you need in the Expo SDK. No native code required.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-orange-500/50 bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur hover:border-orange-500/70 transition-all">
          <CardHeader>
            <Cloud className="h-12 w-12 text-orange-400 mb-2" />
            <CardTitle className="text-xl">Over-the-Air Updates</CardTitle>
            <CardDescription>
              Push fixes and features instantly to users without app store approval. Update your app in minutes, not days.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur hover:border-blue-500/70 transition-all">
          <CardHeader>
            <Code className="h-12 w-12 text-blue-400 mb-2" />
            <CardTitle className="text-xl">Recommended by Meta</CardTitle>
            <CardDescription>
              The only native framework officially recommended by Meta. 10 years of development, trusted by thousands of enterprises.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-emerald-500/50 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 backdrop-blur hover:border-emerald-500/70 transition-all">
          <CardHeader>
            <Users className="h-12 w-12 text-emerald-400 mb-2" />
            <CardTitle className="text-xl">50K+ Discord Community</CardTitle>
            <CardDescription>
              Join 80% of React Native developers who choose Expo. 40K+ GitHub stars, 3M+ users worldwide, 500K+ projects created.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 backdrop-blur hover:border-cyan-500/70 transition-all">
          <CardHeader>
            <Shield className="h-12 w-12 text-cyan-400 mb-2" />
            <CardTitle className="text-xl">Enterprise-Grade Security</CardTitle>
            <CardDescription>
              SOC 2 Type 2 and GDPR compliant. Scales to serve 100s of millions of end users. Trusted by top-ranking App Store apps.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* Developer Tools */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Best-in-Class Developer Tools
            </span>
          </h2>
          <p className="text-muted-foreground">Everything you need to develop, deploy, and scale your app</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-400">Expo Go</CardTitle>
              <CardDescription className="text-base">
                Develop on your phone, just like your users will experience your app. Test instantly without building.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => window.open('https://expo.dev/go', '_blank')}
              >
                Download Expo Go →
              </Button>
            </CardContent>
          </Card>

          <Card className="border-pink-500/30 bg-pink-500/5">
            <CardHeader>
              <CardTitle className="text-2xl text-pink-400">Expo Orbit</CardTitle>
              <CardDescription className="text-base">
                Launch emulators and simulators with a click. No need to open Android Studio or Xcode.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                onClick={() => window.open('https://expo.dev/orbit', '_blank')}
              >
                Get Expo Orbit →
              </Button>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader>
              <CardTitle className="text-2xl text-orange-400">Expo Atlas</CardTitle>
              <CardDescription className="text-base">
                Inspect and optimize your app bundle visually. See exactly what's in your build and reduce size.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => window.open('https://docs.expo.dev/guides/analyzing-bundles/', '_blank')}
              >
                Learn About Atlas →
              </Button>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader>
              <CardTitle className="text-2xl text-blue-400">EAS (Expo Application Services)</CardTitle>
              <CardDescription className="text-base">
                Build, submit, and update your apps automatically. CI/CD built specifically for React Native.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => window.open('https://expo.dev/eas', '_blank')}
              >
                Explore EAS →
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Expo */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              Why Founders Choose Expo
            </span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-emerald-500/30 bg-emerald-500/5 text-center">
            <CardContent className="pt-6">
              <TrendingUp className="h-10 w-10 text-emerald-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-emerald-400 mb-2">10x Faster</p>
              <p className="text-sm text-muted-foreground">Ship to production in weeks, not months</p>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5 text-center">
            <CardContent className="pt-6">
              <Users className="h-10 w-10 text-purple-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-purple-400 mb-2">3M+ Users</p>
              <p className="text-sm text-muted-foreground">Trusted by developers worldwide</p>
            </CardContent>
          </Card>

          <Card className="border-pink-500/30 bg-pink-500/5 text-center">
            <CardContent className="pt-6">
              <Shield className="h-10 w-10 text-pink-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-pink-400 mb-2">SOC 2</p>
              <p className="text-sm text-muted-foreground">Enterprise-grade security & compliance</p>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5 text-center">
            <CardContent className="pt-6">
              <Code className="h-10 w-10 text-orange-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-orange-400 mb-2">100+ APIs</p>
              <p className="text-sm text-muted-foreground">Production-ready native modules</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 pt-8">
        <Card className="border-purple-500/50 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 backdrop-blur">
          <CardContent className="pt-8 pb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                Ready to Build Your App?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join thousands of startups building production apps with Expo. Get started for free today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                onClick={() => window.open('https://expo.dev/?hl=en-US', '_blank')}
              >
                <Rocket className="mr-2 h-5 w-5" />
                Start Building Now
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
                onClick={() => window.open('https://expo.dev/pricing', '_blank')}
              >
                View Pricing
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
