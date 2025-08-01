export default function About() {
  return (
    <div className="container py-16 px-4">
      <div className="max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-4xl font-bold mb-8 text-center">About StyleHub</h1>
        <div className="prose prose-lg mx-auto space-y-6">
          <p className="text-xl text-muted-foreground mb-8 text-center">
            Your boutique destination for elegant shoes and sophisticated ladies handbags.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Our Story</h2>
              <p className="text-muted-foreground">
                Founded in 2020, StyleHub has been dedicated to celebrating women's style through our exquisite collection of shoes and handbags. We believe every woman deserves to feel confident and beautiful, and our carefully curated pieces are designed to complement the modern woman's lifestyle.
              </p>
              <p className="text-muted-foreground">
                From professional settings to evening occasions, our collection offers versatile options that blend timeless elegance with contemporary trends. Our commitment to quality craftsmanship and personalized service has made us a trusted boutique for discerning women across Pakistan.
              </p>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Why Choose Us?</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Curated selection of premium shoes and handbags</li>
                <li>• Competitive prices in Pakistani Rupees</li>
                <li>• Complete size range for all foot types</li>
                <li>• Express delivery across Pakistan</li>
                <li>• Hassle-free returns and exchanges</li>
                <li>• Personal styling consultation available</li>
              </ul>
              
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Mission:</strong> To empower women through beautiful footwear and handbags that enhance their confidence, while providing personalized service that makes every shopping experience special.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}