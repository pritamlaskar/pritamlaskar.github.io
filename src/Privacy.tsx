import Layout from './Layout';
import body from './privacy-body.html?raw';

export default function Privacy() {
  return (
    <Layout base="/">
      <div className="policy" dangerouslySetInnerHTML={{ __html: body }} />
    </Layout>
  );
}
