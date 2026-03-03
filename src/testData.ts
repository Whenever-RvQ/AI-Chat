import { MessageProps, ConversationProps ,ProvideProps} from './types';

export const messages: MessageProps[] = [
    {
        id: 1,
        conversationId: 1,
        content: 'Hello, how can I assist you today?',
        createdAt: '2024-06-01 10:00',
        updatedAt: '2024-06-01 10:00',
        avatar: 'https://aip-static.cdn.bcebos.com/landing/product/ernie-bote321e5.png',
        type: 'question'
    },
    {
        id: 2,
        conversationId: 1,
        content: 'I would like to know more about your services.',
        createdAt: '2024-06-01 10:01',
        updatedAt: '2024-06-01 10:01',
        avatar: 'https://qph.cf2.poecdn.net/main-thumb-pb-4160791-200-qlqunomdvkyitpedtghnhsgjlutapgfl.jpeg',

        type: 'answer'
    },
    {
        id: 3,
        conversationId: 1,
        content: 'Sure, I can help you with that.',
        createdAt: '2024-06-01 10:02',
        updatedAt: '2024-06-01 10:02',
        avatar: 'https://aip-static.cdn.bcebos.com/landing/product/ernie-bote321e5.png',

        type: 'question'
    },
    {
        id: 4,
        conversationId: 1,
        content: 'We offer a variety of services including ...',
        createdAt: '2024-06-01 10:03',
        updatedAt: '2024-06-01 10:03',
        status: 'loading',
        avatar: 'https://qph.cf2.poecdn.net/main-thumb-pb-4160791-200-qlqunomdvkyitpedtghnhsgjlutapgfl.jpeg',

        type: 'answer'
    }
];

export const conversations: ConversationProps[] = [
    {
        id: 1, selectedModel: 'Model A', updatedAt: '2024-06-01 10:00',
        title: '114514',
        createdAt: '',
        provideId: 0
    },
    {
        id: 2, selectedModel: 'Model B', updatedAt: '2024-06-02 11:30',
        title: '1919810',
        createdAt: '',
        provideId: 0
    },
    {
        id: 3, selectedModel: 'Model C', updatedAt: '2024-06-03 14:15',
        title: '1314520',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },
    {
        id: 4, selectedModel: 'Model D', updatedAt: '2024-06-04 09:45',
        title: '123456',
        createdAt: '',
        provideId: 0
    },

];

export const provides: ProvideProps[] = [
    {
        id: 1,
        name: 'qianfan',
        title: '百度千帆',
        desc: '文心一言 百度出品的大模型',
        models: ['ERNIE-4.0-8K', 'ERNIE-3.5-8K', 'ERNIE-Speed-128K'],
        avatar: 'https://aip-static.cdn.bcebos.com/landing/product/ernie-bote321e5.png',
        createdAt: '2024-07-03',
        updatedAt: '2024-07-03'
    },
    {
        id: 2,
        name: 'dashscope',
        title: '阿里灵积',
        desc: '通义千问',
        // https://help.aliyun.com/zh/dashscope/developer-reference/api-details?spm=a2c4g.11186623.0.0.5bf41507xgULX5#b148acc634pfc
        models: ['qwen-flash', 'qwen-long', 'qwen-vl-plus'],
        avatar: 'https://qph.cf2.poecdn.net/main-thumb-pb-4160791-200-qlqunomdvkyitpedtghnhsgjlutapgfl.jpeg',
        createdAt: '2024-07-03',
        updatedAt: '2024-07-03'
    },
];