"use client";

import { useEffect } from "react";
import { useFieldArray, useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripHorizontal, Plus, Trash2 } from "lucide-react";

import { EditorFormProps } from "@/lib/types";
import { skillSchema, skillType, skillCategoryEnum } from "@/lib/validation";
import { cn } from "@/lib/utils";

import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function SkillForm({ resumeData, setResumeData }: EditorFormProps) {
  const form = useForm<skillType>({
    resolver: zodResolver(skillSchema),
    defaultValues: {
      skills: resumeData.skills || [],
    },
  });

  useEffect(() => {
    const { unsubscribe } = form.watch(async () => {
      const valid = await form.trigger();
      if (!valid) return;

      const values = form.getValues();
      setResumeData((prev) => ({
        ...prev,
        skills: values.skills ?? [],
      }));
    });

    return unsubscribe;
  }, [form, setResumeData]);

  const { fields, append, remove, move } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = fields.findIndex((field) => field.id === active.id);
    const newIndex = fields.findIndex((field) => field.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    move(oldIndex, newIndex);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-[#E5DDD3] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Skills</h1>
          <p className="mt-2 text-sm text-[#6A655F]">
            Add and categorize your skills. Drag items to reorder them.
          </p>
        </div>

        <Form {...form}>
          <div className="space-y-5">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToVerticalAxis]}
            >
              <SortableContext items={fields} strategy={verticalListSortingStrategy}>
                {fields.map((field, index) => (
                  <SkillItem
                    key={field.id}
                    id={field.id}
                    index={index}
                    form={form}
                    remove={remove}
                  />
                ))}
              </SortableContext>
            </DndContext>

            <Button
              type="button"
              onClick={() =>
                append({
                  name: "",
                  category: "OTHER",
                })
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Skill
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

interface SkillItemProps {
  id: string;
  index: number;
  form: UseFormReturn<skillType>;
  remove: (index: number) => void;
}

function SkillItem({ id, index, form, remove }: SkillItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "rounded-xl border bg-white p-5 space-y-4 transition-all",
        isDragging && "relative z-50 cursor-grabbing border-[#D8CEC2] shadow-2xl",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#44423E]">Skill {index + 1}</p>
        <button
          type="button"
          className="cursor-grab touch-none text-[#8A837B] hover:text-[#44423E]"
          {...attributes}
          {...listeners}
          aria-label={`Drag skill ${index + 1}`}
        >
          <GripHorizontal className="size-5" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name={`skills.${index}.name`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Skill</FormLabel>
              <FormControl>
                <Input {...field} value={String(field.value ?? "")} placeholder="Next.js" />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name={`skills.${index}.category`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select value={String(field.value)} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {skillCategoryEnum.options.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />
      </div>

      <Button type="button" variant="destructive" onClick={() => remove(index)}>
        <Trash2 className="mr-2 h-4 w-4" />
        Remove
      </Button>
    </div>
  );
}
