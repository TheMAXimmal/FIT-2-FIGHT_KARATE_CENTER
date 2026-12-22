interface Review {
  reviewId: string;
  reviewer: { displayName: string; profilePhotoUrl?: string };
  starRating: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE';
  comment?: string;
  createTime: string;
}

const STAR_MAP: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} className="h-4 w-4" fill={n <= rating ? 'hsl(var(--accent))' : 'hsl(var(--muted))'}
          viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const reviews: Review[] = [
  { reviewId: "r1", reviewer: { displayName: "Sanjib Pradhan", profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjUiTOm7R6CoR3iHeW4VcmF0ncc5NHZX6eh52AgkBCf97ynqbYgRcQ=s120-c-rp-mo-ba12-br100" }, starRating: "FIVE", comment: "Nice institute for karate. Good place for kids, well trainers and coaches for children.", createTime: "2025-01-21T11:01:35Z" },
  { reviewId: "r2", reviewer: { displayName: "Debashreeta Mohapatra", profilePhotoUrl: "https://lh3.googleusercontent.com/a/ACg8ocKnDo0QzTbdqdBld0Imn3q4F_xeofMUGsuNxA21SiTh9cs5GMU=s120-c-rp-mo-br100" }, starRating: "FOUR", comment: "Very good. Children are actively and energetically participating in all the tournaments and achieving success.", createTime: "2025-01-21T10:05:33Z" },
  { reviewId: "r3", reviewer: { displayName: "Jayashree Patra", profilePhotoUrl: "https://lh3.googleusercontent.com/a/ACg8ocK8s-IvLCYvUJ-8gdoEm1dETDXC8Y4XEHOekCB4Yd0h0xYLJg=s120-c-rp-mo-br100" }, starRating: "FIVE", comment: "Very nice and outstanding performance in tournaments.", createTime: "2025-01-21T10:16:06Z" },
  { reviewId: "r4", reviewer: { displayName: "Manoranjan Paikaray", profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjWBm-Q-a-bvcKWC0Y1fnLynH9FuSxRkWb0KOXR09xF_kcvtVQ8Rzw=s120-c-rp-mo-br100" }, starRating: "FIVE", comment: "Very Good Training Centre.", createTime: "2025-01-21T12:32:12Z" },
  { reviewId: "r5", reviewer: { displayName: "Smitarani Nayak", profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjVuMYdv3VHtlLKR2njwwEXN1S3tPYl_ORk7LLUE7akzK4wYmqo=s120-c-rp-mo-br100" }, starRating: "FIVE", createTime: "2025-01-21T12:38:39Z" },
  { reviewId: "r6", reviewer: { displayName: "Swetaneeta Peter", profilePhotoUrl: "https://lh3.googleusercontent.com/a/ACg8ocL_QMA1N1oS1KitjI48NzRbgfBwRQzGGvxnYkboAP3iR2Helg=s120-c-rp-mo-br100" }, starRating: "FIVE", createTime: "2024-09-07T10:43:48Z" },
];

export default function GoogleReviews() {
  const avgRating = (reviews.reduce((s, r) => s + (STAR_MAP[r.starRating] ?? 5), 0) / reviews.length).toFixed(1);

  return (
    <section className="px-4 py-24" style={{ background: 'hsl(var(--background))' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'hsl(var(--accent))', fontFamily: 'var(--font-sans)' }}>Google Reviews</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'hsl(var(--foreground))', fontFamily: 'var(--font-heading)' }}>
            What Our Students Say
          </h2>
          <div className="inline-flex items-center gap-3 mt-2 px-5 py-2 rounded-full border"
            style={{ borderColor: 'hsl(var(--accent) / 0.3)', background: 'hsl(var(--card))' }}>
            <span className="text-2xl font-bold" style={{ color: 'hsl(var(--accent))', fontFamily: 'var(--font-heading)' }}>{avgRating}</span>
            <StarRating rating={Math.round(parseFloat(avgRating))} />
            <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{reviews.length} reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.reviewId} className="p-6 rounded-2xl border flex flex-col gap-4"
              style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="flex items-center gap-3">
                {r.reviewer.profilePhotoUrl ? (
                  <img src={r.reviewer.profilePhotoUrl} alt={r.reviewer.displayName}
                    className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                    {r.reviewer.displayName.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'hsl(var(--foreground))', fontFamily: 'var(--font-heading)' }}>
                    {r.reviewer.displayName}
                  </p>
                  <StarRating rating={STAR_MAP[r.starRating] ?? 5} />
                </div>
              </div>
              {r.comment && (
                <p className="text-sm leading-relaxed flex-1" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
                  "{r.comment}"
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
