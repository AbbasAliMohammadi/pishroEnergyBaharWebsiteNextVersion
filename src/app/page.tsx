import React from "react";
import Video from "@/components/Home/Video";
import Category from "@/components/Home/ProductCategory";
import Project from "@/components/Home/Project";
import AboutUs from "@/components/Home/AboutUs";
import ProductSubCategory from "@/components/Home/ProductSubCategory";
import { Metadata } from "next";
import prisma from "@/lib/prisma";
export const metadata: Metadata = {
  title: "پیشرو انرژی بهار |Pishro Energy Bahar",
};

export default async function Home() {

  const category = await prisma.productCategory.findMany();
  const subCat = await prisma.productSubCategory.findMany({
    orderBy:{
      createdDate: 'desc',
    },
    take: 9,
  });

  return (
    <main>
      <Video />
      <Category props={category} />
      <Project />
      <AboutUs />
      <ProductSubCategory props={subCat}/>
    </main>
  );
}