import Image from "next/image";

const ProductDetail = () => {
    return (
        <main className="container mx-auto py-40 flex gap-12 ">
            <div className="bg-primary-light aspect-square min-w-10 flex justify-center items-center">
                <Image src="/image/products/product-4.svg" 
                width={550}
                height={550}
                alt="product image 4"
                className="aspect-square object-contain " />
            </div>
            <div className="w-full py-7">
                <h1 className="font-bold mb-6 text-5xl">SportsOn HyperSoccer v2</h1>
                <div className="text-primary bg-primary-light w-fit rounded-full py-2 px-6 mb-6">Football</div>
                <p className="leading-loose mb-8">
                The SportsOn HyperSoccer v2 is engineered for the player who demands precision, power, and unrivaled speed on the pitch. Featuring a striking, two-toned black and white design with deep crimson accents, these cleats don't just perform—they make a statement. Experience the future of football footwear with v2's enhanced fit and cutting-edge traction.
                </p>
                <div className="text-primary text-3xl font-semibold">
                    {
                        Intl.NumberFormat("id-ID", {
                            style: 'currency',
                            currency: "IDR",
                            minimumFractionDigits: 0,
                        }).format(458000)
                    }
                </div>
            </div>

        
            
            
        </main>
    )
}

export default ProductDetail;