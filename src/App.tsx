import { ArrowRightOutlined, GithubOutlined } from '@ant-design/icons'
import { Button, Card, Space, Tag, Typography } from 'antd'

const stack = ['Vite', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Ant Design 6']

const notes = [
  '开箱即用的主题 Provider',
  'Tailwind 负责布局与节奏',
  'Ant Design 负责基础组件',
]

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f3f6ee_0%,#eef2e6_48%,#f8faf6_100%)] px-6 py-8 text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.12),transparent_28%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center">
        <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,1.35fr)_360px]">
          <section className="rounded-[32px] border border-white/70 bg-white/78 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur xl:p-10">
            <Space wrap size={[8, 8]} className="mb-6">
              {stack.map((item) => (
                <Tag key={item} variant="filled" className="rounded-full px-3 py-1 text-sm">
                  {item}
                </Tag>
              ))}
            </Space>

            <Typography.Title className="!mb-4 !text-4xl !font-semibold !tracking-[-0.06em] !text-slate-950 md:!text-6xl">
              A clean starter for product experiments.
            </Typography.Title>

            <Typography.Paragraph className="!mb-8 max-w-2xl !text-base !leading-7 !text-slate-600 md:!text-lg">
              这个首页保留了足够干净的结构：Tailwind 负责布局节奏，Ant Design
              负责组件与主题，你可以在此基础上快速开始后续页面开发。
            </Typography.Paragraph>

            <div className="flex flex-wrap gap-3">
              <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
                开始开发
              </Button>
              <Button
                size="large"
                icon={<GithubOutlined />}
                href="https://github.com/"
                target="_blank"
              >
                项目仓库
              </Button>
            </div>
          </section>

          <aside className="flex flex-col gap-6">
            <Card variant="borderless" className="bg-white/82 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
              <Typography.Text className="!mb-3 !block !text-xs !font-medium !uppercase !tracking-[0.24em] !text-slate-400">
                Starter Notes
              </Typography.Text>
              <div className="space-y-3">
                {notes.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm text-slate-600"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Card>

            <Card variant="borderless" className="bg-slate-950 text-slate-50 shadow-[0_24px_64px_rgba(15,23,42,0.18)]">
              <Typography.Text className="!mb-4 !block !text-xs !font-medium !uppercase !tracking-[0.24em] !text-slate-400">
                Next Step
              </Typography.Text>
              <Typography.Title level={4} className="!mb-3 !text-slate-300">
                把这里当作应用外壳。
              </Typography.Title>
              <Typography.Paragraph className="!mb-0 !text-slate-300">
                继续补路由、状态管理、请求层或业务模块即可，不需要再从默认模板清理一遍。
              </Typography.Paragraph>
            </Card>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default App
