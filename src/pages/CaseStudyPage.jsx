import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getCaseStudy } from '../data/caseStudies';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const data = getCaseStudy(slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (data?.redirectTo) return <Navigate to={`/case/${data.redirectTo}`} replace />;

  return (
    <main className="case wrap">
      <Link className="back" to="/">Back to home</Link>
      {!data ? (
        <h1>This page doesn’t exist</h1>
      ) : (
        <article>
          <h1>{data.title}</h1>
          <p className="lead">{data.subtitle}, {data.year}</p>
          {(data.detail || data.desc || '').split('\n\n').map((p) => <p key={p}>{p}</p>)}
          {data.stack?.length > 0 && <p className="muted">Built with {data.stack.join(', ')}.</p>}
          {data.link && <a className="btn" href={data.link} target="_blank" rel="noreferrer">Visit site</a>}
          <div className="gallery">
            {data.images?.map((src, i) => (
              <img key={src} src={src} alt={`${data.title}, photo ${i + 1}`} loading="lazy" />
            ))}
          </div>
        </article>
      )}
    </main>
  );
}
