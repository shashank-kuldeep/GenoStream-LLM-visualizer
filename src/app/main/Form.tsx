"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState, useEffect, useRef, useCallback } from "react"
import 'reactflow/dist/style.css'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from 'next/link'
import { makeChatRequest } from "../helper/chat.request"

const formSchema = z.object({
  message: z.string().min(2, {
    message: "Message must be at least 2 characters.",
  }),
})


export default function FormDemo() {
  const [response, setResponse] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const responseRef = useRef<HTMLDivElement>(null)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  })
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight
    }
  }, [response])


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setResponse('')

    await makeChatRequest(values.message, (data) => {
      // Add text content to response
      if (data.type === 'text' && data.content) {
        setResponse(prev => prev + data.content)
      }
    })
    
    setIsLoading(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Input placeholder="Type your message..." {...field} />
              </FormControl>
              <FormDescription>
                Enter the message you want to send to the llm server
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Submit'}
          </Button>
          <Link href="/flow" target="_blank">
            <Button type="button" variant="outline">
              Open Flow View
            </Button>
          </Link>
        </div>
      </form>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {response && (
          <div className="p-4 bg-gray-100 rounded">
            <h3 className="font-semibold mb-2">Text Response:</h3>
            <div 
              ref={responseRef}
              className="h-40 overflow-y-auto bg-white p-3 rounded border whitespace-pre-wrap"
            >
              {response}
            </div>
          </div>
        )}
      </div>
    </Form>
  )
}