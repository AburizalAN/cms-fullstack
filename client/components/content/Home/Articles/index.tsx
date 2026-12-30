import Masonry, { MasonryItem } from "@/components/Masonry";
import useWindowWidth from "@/hooks/useWindowWidth";
import useSWR from "@/hooks/useSWR";
import useAxios from "@/hooks/useAxios";
import { Spinner } from "@/components/reusable";
import Link from "next/link";
import moment from "moment";
import { RiArrowDropRightLine } from "react-icons/ri";
import {
  CyberDecodeText,
  ScrollReveal,
  SplitTextReveal,
} from "@/components/reusable/Animation";

const Articles = () => {
  const windowWidth = useWindowWidth();
  const cols = windowWidth < 641 ? 1 : windowWidth < 993 ? 2  : 3;

  const axios = useAxios();

  const uri = `/posts`;
  const { data: posts, isValidating: loadingPosts }: any = useSWR(uri, async() => {
    const res = await axios.get(uri);
    if (res.data.data) {
      return res.data.data;
    }
  });
  return (
    <div id="articles" className="max-w-6xl m-auto mt-[120px]">
      <ScrollReveal direction="up" className="mb-8">
        <div className="font-mono text-sm uppercase tracking-widest text-cyan-700 dark:text-cyan-400 mb-2">
          <CyberDecodeText text="// Transmissions" once={false} />
        </div>
        <h2 className="font-bold text-slate-900 dark:text-slate-100">
          <SplitTextReveal text="Articles" delay={0.1} once={false} />
        </h2>
      </ScrollReveal>
      {loadingPosts ? (
        <div className="w-full grid place-items-center py-12">
          <Spinner width={40} height={40} withColor={true}/>
        </div>
      ) : posts?.length > 0 ? (
        <div className="grid grid-cols-3">
          {posts.map((post: any, i: number) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.12}> 
              <div className="post-card-item group hover:-translate-y-1.5">
                <Link href={`/blog/${post.slug}`} className="no-underline">
                  <div className="rounded-t-xl flex items-center justify-center overflow-hidden border-b border-slate-200/80 dark:border-cyan-500/15 bg-slate-100 dark:bg-slate-950">
                    <img
                      src={post.featured_image ?? "https://dummyimage.com/600x400/0f172a/22d3ee.png&text=Article"}
                      className="w-full h-full block group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </Link>
                <div className="p-4 sm:p-6">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {post.categories.map((category: any, i: number) => (
                      <span
                        key={i}
                        className="font-mono text-xs leading-none text-cyan-700 dark:text-cyan-300 py-1 px-2.5 font-semibold bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/30 rounded-full"
                      >
                        {category.title}
                      </span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="no-underline">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors line-clamp-2">
                      {post.title}
                    </h1>
                  </Link>
                  <div className="flex items-center mb-2 mt-2 text-slate-500 font-mono">
                    <div className="text-xs">{moment(post.published_at).format("MMMM DD, YYYY")}</div>
                  </div>
                  <div
                    className="text-base text-slate-600 dark:text-slate-400 line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  >  
                  </div>
                  <div className="mt-5">
                    <Link
                      className="mr-auto font-mono text-sm leading-none flex w-max items-center gap-1 no-underline text-cyan-700 dark:text-cyan-400 font-semibold hover:text-cyan-600 dark:hover:text-cyan-300 transition-all duration-300"
                      href={`/blog/${post.slug}`}
                    >
                        Continue Reading <RiArrowDropRightLine className="text-[20px]" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <ScrollReveal direction="scale" className="w-full h-full grid place-items-center py-12 rounded-2xl border border-slate-200/90 dark:border-cyan-500/15 bg-white/75 dark:bg-slate-900/40 font-mono text-slate-500 dark:text-slate-400">
          No Data
        </ScrollReveal>
      )}
    </div>
  )
}

export default Articles;