import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Loading } from "@/components/kit/loading.tsx";
import { useHealth } from "@/generated/api.ts";

/** Shows whether the API answers. */
export function StatusScreen() {
  const health = useHealth();
  if (health.isPending) {
    return <Loading />;
  }
  if (health.isError) {
    return (
      <Alert variant="destructive">
        <AlertTitle>The API does not answer</AlertTitle>
        <AlertDescription>
          <Button variant="outline" onClick={() => void health.refetch()}>
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    );
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>App</CardTitle>
      </CardHeader>
      <CardContent>The API answers.</CardContent>
    </Card>
  );
}
