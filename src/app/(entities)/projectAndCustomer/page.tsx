import { getProjects } from '@/lib/projects'
import Image from 'next/image'
import { Metadata } from 'next'
import { cache } from 'react'

// Wrap getProjects with cache 
const cachedGetProjects = cache(getProjects)

export async function generateMetadata({ searchParams }: { searchParams?: { page?: string } }): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page || 1)
  const { projects } = await cachedGetProjects(page)
  const keywords = projects.map((p: any) => p.title)
  const description =
  projects.length > 0
      ? `پروژه‌ها و مشتریان شامل: ${projects.map((d) => d.title).join(', ')}`
      : 'لیستی منتشر شده.'

  return {
    title: 'پروژه و مشتریان | شرکت پیشرو انرژی بهار',
    description,
    keywords,
    alternates: { canonical: '/projectAndCustomer' },
  }
}

export default async function ProjectsPage({ searchParams }: { searchParams?: { page?: string } }) {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page || 1)
  const { projects, totalPages, currentPage } = await cachedGetProjects(page)

  return (
    <main className="container">
      <section id="projectAndCustomer" aria-labelledby="projects-heading">
        {projects.length > 0 ? (
          <>
        <div className="max-w-6xl mx-auto p-4">
          <h1 id="projects-heading" className="text-3xl font-bold mb-6">
            پروژه و مشتریان
          </h1> 

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {projects.map((project) => (
              <article
                key={project.id.toString()}
                className="bg-white rounded shadow hover:shadow-lg transition overflow-hidden"
              >
                {project.photo && (
                  <>
                     <div className="relative rounded-3xl" style={{height:'350px'}}>
                        <Image src={`/images/projectAndCustomer/${project.photo}`} alt="loading" width={389} height={262} className="m-auto clipPath" />
                        <div style={{backgroundColor:'#1c2e5b'}} className="absolute right-5 -bottom-2 rounded-full p-2  animate-bounce">
                             <h6 className="text-white uppercase text-center text-sm font-medium">پیشرو<br />انرژی بهار</h6>
                         </div>
                      </div>
                  </>
                )}

                <div className="p-4 overflow-scroll" style={{maxHeight:'350px'}}>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h2>
                  <p className="text-gray-600 text-sm line-clamp-3">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center mt-10 space-x-2">
            {currentPage > 1 && (
              <a
                href={`?page=${currentPage - 1}`}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                قبلی
              </a>
            )}

            <span className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
              صفحه {currentPage} از {totalPages}
            </span>

            {currentPage < totalPages && (
              <a
                href={`?page=${currentPage + 1}`}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1c2e5b]rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                بعدی
              </a>
            )}
          </div>
        </div>
        </>
        ):(
          <div style={{width:'100%'}} className="text-center  text-gray-500 p-6 bg-white rounded shadow">
                      هیچ معلومات یافت نشد
         </div>
        )}
      </section>
    </main>
  )
}
