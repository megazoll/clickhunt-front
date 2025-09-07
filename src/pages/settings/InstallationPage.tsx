import { useState } from 'react';
import { useSites } from '@/api/hooks/useSettings';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Code, Copy, Check, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const JAVASCRIPT_SNIPPET = `<script>
(function(c,l,i,c,k,h,u,n,t){
  h=l.createElement(i);h.async=true;h.src="https://cdn.clickhunt.io/tracker.js";
  h.onload=function(){window.ch=new ClickHunt("ch-XXXXXX")};
  t=l.getElementsByTagName(i)[0];t.parentNode.insertBefore(h,t);
})(window,document,'script');
</script>`;

export function InstallationPage() {
  const { data: sites, isPending } = useSites();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JAVASCRIPT_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Ваши сайты</CardTitle>
          <CardDescription>
            Добавьте код отслеживания на каждый сайт, с которого вы хотите собирать данные.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isPending ? (
            <div className="flex justify-center items-center h-24">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : (
            sites?.map(site => (
              <div key={site.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{site.name}</p>
                  <p className="text-sm text-muted-foreground">{site.url}</p>
                  <div className="flex items-center gap-2 text-sm mt-1">
                    <span className={`h-2 w-2 rounded-full ${site.status === 'receiving_data' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                    {site.status === 'receiving_data' ? 'Данные поступают' : 'Ожидание данных'}
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="mt-2 sm:mt-0">
                      <Code className="mr-2 h-4 w-4" /> Код установки
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                      <DialogTitle>Код установки для "{site.name}"</DialogTitle>
                      <DialogDescription>
                        Вставьте этот код перед закрывающим тегом `head` на каждой странице вашего сайта.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="relative bg-slate-900 text-white p-4 rounded-md font-mono text-sm">
                      <pre><code>{JAVASCRIPT_SNIPPET}</code></pre>
                      <Button size="icon" variant="ghost" className="absolute top-2 right-2 h-8 w-8 text-slate-300 hover:text-white" onClick={handleCopy}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <Alert>
                        <AlertTitle>Нужна помощь?</AlertTitle>
                        <AlertDescription>
                            Ознакомьтесь с нашими <a href="#" className="font-medium text-primary hover:underline">инструкциями для GTM, WordPress и других платформ</a>.
                        </AlertDescription>
                    </Alert>
                  </DialogContent>
                </Dialog>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </>
  );
}