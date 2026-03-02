import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewTaskPage() {
	return (
		<div className="min-h-screen bg-muted/40">
			<main className="container mx-auto py-10 px-4">
				<div className="mx-auto w-full max-w-xl">
					<div className="mb-4">
						<Button asChild variant="outline">
							<Link href="/dashboard">Back to Dashboard</Link>
						</Button>
					</div>
					<Card className="shadow-sm">
						<CardHeader>
							<CardTitle>Create Todo</CardTitle>
						</CardHeader>
						<CardContent>
							<form className="space-y-4">
								<div className="space-y-2">
									<Label htmlFor="todo-title">Title</Label>
									<Input id="todo-title" name="title" placeholder="Enter todo title" />
								</div>

								<div className="space-y-2">
									<Label htmlFor="todo-description">Description</Label>
									<Input id="todo-description" name="description" placeholder="Enter todo description (optional)" />
								</div>

								<Button type="submit" className="w-full">
									Create Todo
								</Button>

								<div role="status" aria-live="polite" className="rounded-md border bg-muted/50 p-3 text-sm">
									<p className="font-medium text-primary">Todo added successfully.</p>
									<p className="text-muted-foreground">UI preview only: show this after the API returns status 200.</p>
								</div>
							</form>
						</CardContent>
					</Card>
				</div>
			</main>
		</div>
	);
}
