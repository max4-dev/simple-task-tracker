"use client";

import { useTranslations } from "next-intl";

import { useState, type FormEvent, type ReactNode } from "react";
import { Check, Ellipsis, Plus, Info, Trash2 } from "lucide-react";

import { BRANDING } from "@/shared/config";

import {
  Logo,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui";


function Section({ title, description, children }: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">{children}</CardContent>
    </Card>
  );
}

export function UiKitPage() {
  const t = useTranslations();
  const priorities = [
    { value: "low", label: t("demo.low") },
    { value: "normal", label: t("demo.normal") },
    { value: "high", label: t("demo.high") },
  ];
  const [notice, setNotice] = useState(t("demo.theResultOfYourActionWillAppear"));
  const [completed, setCompleted] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState(t("demo.buildTheBaseComponents"));
  const [draftTitle, setDraftTitle] = useState("");

  function createTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draftTitle.trim();
    if (!title) return;
    setTaskTitle(title);
    setCompleted(false);
    setNotice(t("demo.demoTaskCreatedName", { name: title }));
    setDraftTitle("");
    setDialogOpen(false);
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-10 sm:py-16">
      <header className="mb-10 space-y-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Logo className="size-4" />
          <span>{BRANDING.NAME}</span>
          <span aria-hidden="true">/</span>
          <span>{t("demo.components")}</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-xl space-y-3">
            <Badge variant="secondary">{t("demo.interfaceBasics")}</Badge>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("demo.justTheEssentials")}</h1>
            <p className="text-sm leading-6 text-muted-foreground">
              {t("demo.introduction")}
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger render={<Button />}>
              <Plus data-icon="inline-start" /> {t("demo.newTask")}
            </DialogTrigger>
            <DialogContent>
              <form onSubmit={createTask} className="space-y-6">
                <DialogHeader>
                  <DialogTitle>{t("demo.newTask")}</DialogTitle>
                  <DialogDescription>
                    {t("demo.demoTaskHint")}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-2">
                  <Label htmlFor="new-task-title">{t("common.name")}</Label>
                  <Input id="new-task-title" placeholder={t("demo.whatNeedsToBeDone")} required
                    value={draftTitle} onChange={(event) => setDraftTitle(event.target.value)} />
                </div>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>{t("common.cancel")}</DialogClose>
                  <Button type="submit" disabled={!draftTitle.trim()}>{t("task.createTask")}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <Tabs defaultValue="components" className="gap-6">
        <TabsList variant="line" aria-label={t("demo.interfaceExamples")}>
          <TabsTrigger value="components">{t("demo.components")}</TabsTrigger>
          <TabsTrigger value="preview">{t("demo.sampleTask")}</TabsTrigger>
        </TabsList>

        <TabsContent value="components">
          <div className="grid gap-5 md:grid-cols-2">
            <Section title={t("demo.buttons")} description={t("demo.primaryActionsVariantsAndSizes")}>
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={() => setNotice(t("demo.changesSaved"))}><Plus data-icon="inline-start" />{t("demo.primary")}</Button>
                <Button variant="secondary" onClick={() => setNotice(t("demo.secondarySelected"))}>{t("demo.secondary")}</Button>
                <Button variant="outline" onClick={() => setNotice(t("demo.outlineSelected"))}>{t("demo.outline")}</Button>
                <Button variant="ghost" onClick={() => setNotice(t("demo.ghostSelected"))}>{t("demo.ghost")}</Button>
                <Button variant="destructive" onClick={() => setNotice(t("demo.deletePressed"))}><Trash2 />{t("common.delete")}</Button>
                <Button variant="link" onClick={() => setNotice(t("demo.linkSelected"))}>{t("demo.link")}</Button>
              </div>
              <Separator />
              <div className="flex flex-wrap items-center gap-2">
                <Button size="xs" variant="outline" onClick={() => setNotice(t("demo.sizeXS"))}>XS</Button>
                <Button size="sm" variant="outline" onClick={() => setNotice(t("demo.sizeS"))}>{t("demo.small")}</Button>
                <Button size="lg" variant="outline" onClick={() => setNotice(t("demo.sizeL"))}>{t("demo.large")}</Button>
                <Tooltip>
                  <TooltipTrigger render={<Button size="icon" variant="outline" aria-label={t("task.addTask")} onClick={() => setDialogOpen(true)} />}>
                    <Plus />
                  </TooltipTrigger>
                  <TooltipContent>{t("task.addTask")}</TooltipContent>
                </Tooltip>
                <Button disabled>{t("demo.unavailable")}</Button>
              </div>
            </Section>

            <Section title={t("demo.inputFields")} description={t("demo.labelsHintsAndFieldStates")}>
              <div className="space-y-2">
                <Label htmlFor="task-name">{t("task.taskTitle")}</Label>
                <Input id="task-name" placeholder={t("demo.forExampleSketchTheFirstScreen")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="task-description">{t("common.description")}</Label>
                <Textarea id="task-description" placeholder={t("demo.aFewWordsAboutTheTask")} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="invalid-input">{t("demo.withAnError")}</Label>
                  <Input id="invalid-input" aria-invalid="true" aria-describedby="input-error" defaultValue="" placeholder={t("common.requiredField")} />
                  <p id="input-error" className="text-xs text-destructive">{t("demo.enterATaskTitle")}</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="disabled-input">{t("demo.disabledField")}</Label>
                  <Input id="disabled-input" disabled placeholder={t("demo.readOnly")} />
                </div>
              </div>
            </Section>

            <Section title={t("demo.selectionAndToggles")} description={t("demo.selectionDescription")}>
              <div className="space-y-2">
                <Label htmlFor="priority">{t("demo.priority")}</Label>
                <Select items={priorities} defaultValue="normal">
                  <SelectTrigger id="priority" className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => <SelectItem key={priority.value} value={priority.value}>{priority.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="completed" checked={completed} onCheckedChange={setCompleted} />
                <Label htmlFor="completed">{t("demo.taskCompleted")}</Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="disabled-checkbox" disabled />
                <Label htmlFor="disabled-checkbox">{t("demo.disabledOption")}</Label>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="notifications">{t("demo.taskNotifications")}</Label>
                <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
              </div>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="disabled-switch">{t("demo.disabledSetting")}</Label>
                <Switch id="disabled-switch" disabled size="sm" />
              </div>
            </Section>

            <Section title={t("demo.interfaceDetails")} description={t("demo.detailsDescription")}>
              <div className="flex flex-wrap gap-2">
                <Badge>{t("project.inProgress")}</Badge>
                <Badge variant="secondary">{t("demo.planned")}</Badge>
                <Badge variant="outline"><Check />{t("project.done")}</Badge>
                <Badge variant="destructive">{t("demo.overdue")}</Badge>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl border p-3">
                <span className="text-sm">{t("demo.taskActions")}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button size="icon-sm" variant="ghost" aria-label={t("demo.taskActions")} />}><Ellipsis /></DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => { setCompleted(true); setNotice(t("demo.demoCompleted")); }}><Check />{t("demo.complete")}</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setDialogOpen(true)}><Plus />{t("demo.createNew")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem disabled>{t("demo.moveToProject")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Separator />
              <div className="space-y-3" role="status" aria-label={t("demo.taskLoadingExample")}>
                <p className="text-xs text-muted-foreground">{t("demo.loadingExample")}</p>
                <div className="flex items-center gap-3">
                  <Skeleton className="size-9 rounded-lg" />
                  <div className="flex-1 space-y-2"><Skeleton className="h-3 w-3/4" /><Skeleton className="h-3 w-1/2" /></div>
                </div>
              </div>
            </Section>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>{t("demo.taskOverview")}</CardTitle>
              <CardDescription>{t("demo.exampleDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-start gap-3">
                <Checkbox id="preview-completed" className="mt-1" checked={completed} onCheckedChange={setCompleted} />
                <div className="min-w-0 flex-1 space-y-2">
                  <Label htmlFor="preview-completed" className={`break-words leading-6 ${completed ? "text-muted-foreground line-through" : ""}`}>{taskTitle}</Label>
                  <p className="text-sm text-muted-foreground">{t("demo.workspaceIntro")}</p>
                </div>
              </div>
              <Separator />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge variant={completed ? "secondary" : "outline"}>{completed ? t("project.done") : t("project.inProgress")}</Badge>
                <Button variant="outline" size="sm" onClick={() => setDialogOpen(true)}><Plus />{t("demo.newTask")}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <footer className="mt-8 flex items-start gap-2 text-sm text-muted-foreground" role="status" aria-live="polite">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>{notice}</p>
      </footer>
    </main>
  );
}
