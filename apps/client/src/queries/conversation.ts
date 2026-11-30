import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Conversation, ConversationSummary } from '@repo/api';
import { computed, toValue, type MaybeRefOrGetter } from 'vue';

import { client } from '@/client';

export const CONVERSATION_REFETCH_INTERVAL_MS = 30_000;

export const conversationQueryKeys = {
  all: ['conversations'] as const,
  list: () => [...conversationQueryKeys.all, 'list'] as const,
  detail: (id: string | null) => [...conversationQueryKeys.all, 'detail', id] as const,
};

function toConversationSummary(conversation: Conversation): ConversationSummary {
  const { messages: _, ...summary } = conversation;
  return summary;
}

function prependConversation(
  conversations: ConversationSummary[] | undefined,
  summary: ConversationSummary,
): ConversationSummary[] {
  return [summary, ...(conversations ?? []).filter(({ id }) => id !== summary.id)];
}

export function useConversationListQuery() {
  return useQuery({
    queryKey: conversationQueryKeys.list(),
    queryFn: () => client.conversation.list(),
    refetchInterval: CONVERSATION_REFETCH_INTERVAL_MS,
    refetchIntervalInBackground: false,
  });
}

export function useConversationQuery(id: MaybeRefOrGetter<string | null>) {
  const resolvedId = computed(() => toValue(id));

  return useQuery({
    queryKey: computed(() => conversationQueryKeys.detail(resolvedId.value)),
    queryFn: () => {
      if (!resolvedId.value) {
        throw new Error('Cannot fetch a conversation without an id.');
      }

      return client.conversation.find({ id: resolvedId.value });
    },
    enabled: computed(() => resolvedId.value !== null),
    refetchInterval: CONVERSATION_REFETCH_INTERVAL_MS,
    refetchIntervalInBackground: false,
  });
}

export function useCreateConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { title: string }) => client.conversation.create(input),
    onSuccess: async (conversation) => {
      queryClient.setQueryData(conversationQueryKeys.detail(conversation.id), conversation);
      queryClient.setQueryData<ConversationSummary[]>(
        conversationQueryKeys.list(),
        (conversations) => prependConversation(conversations, toConversationSummary(conversation)),
      );
      await queryClient.invalidateQueries({
        queryKey: conversationQueryKeys.list(),
        exact: true,
      });
    },
  });
}

export function useUpdateConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: {
      id: string;
      title?: string;
      messages?: Conversation['messages'];
    }) => {
      const conversation = await client.conversation.update(input);
      if (!conversation) {
        throw new Error(`Conversation "${input.id}" was not found.`);
      }

      return conversation;
    },
    onSuccess: async (conversation) => {
      queryClient.setQueryData(conversationQueryKeys.detail(conversation.id), conversation);
      queryClient.setQueryData<ConversationSummary[]>(
        conversationQueryKeys.list(),
        (conversations) => prependConversation(conversations, toConversationSummary(conversation)),
      );
      await queryClient.invalidateQueries({
        queryKey: conversationQueryKeys.list(),
        exact: true,
      });
    },
  });
}
