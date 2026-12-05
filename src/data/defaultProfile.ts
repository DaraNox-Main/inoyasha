import { ArtistProfileData } from '../types/profile';
import { DEFAULT_ARTWORK_DATA_URL } from './defaultArtwork';

export const DEFAULT_PROFILE_DATA: ArtistProfileData = {
  theme: 'auto',
  brand: {
    stamp: '',
    subtitle: 'ARTIST PROFILE',
    footer: '© 2026 Nguyễn Minh Huy – Cá Ino // InoYasha',
  },
  home: {
    artworkUrl: DEFAULT_ARTWORK_DATA_URL,
    artworkAlt: 'Artwork Cánh Cò của Cá Ino',
    fullName: 'NGUYỄN MINH HUY',
    stageName: 'Cá Ino / InoYasha',
    tagline: 'Multidisciplinary Creator | Founder of DaraNox | Music Executive',
    pills: [
      { id: 'pill-about', label: 'About me', target: 'about', icon: 'us' },
      { id: 'pill-music', label: 'My Music', target: 'music', icon: 'am' },
      { id: 'pill-projects', label: 'All of my projects', target: 'projects', icon: 'gr' },
      { id: 'pill-gallery', label: 'My Gallery', target: 'gallery', icon: 'fr' },
      { id: 'pill-contact', label: 'Contact with me', target: 'contact', icon: 'ml' },
    ],
  },
  about: {
    heading: 'About me',
    chips: ['19 tuổi', 'Gio Linh, Quảng Trị', 'Trường Dược – ĐH Y Dược TP.HCM', 'Lớp trưởng D25B'],
    introPrefix:
      'Xin chào, mình là Nguyễn Minh Huy, năm nay 19 tuổi, đến từ xã Gio Linh, tỉnh Quảng Trị. Trong các hoạt động nghệ thuật và âm nhạc, mọi người cũng có thể biết đến mình với nghệ danh ',
    introHighlight1: 'Cá Ino',
    introMiddle: ' hoặc ',
    introHighlight2: 'InoYasha',
    introSuffix: '.',
    timeline: [
      {
        id: 'tl-now',
        period: 'Hiện tại',
        title: 'Trường Dược – ĐH Y Dược TP.HCM',
        description:
          'Hiện mình đang học tại Trường Dược – Đại học Y Dược TP. Hồ Chí Minh. Ngoài việc học, mình tham gia các hoạt động sinh viên với tư cách thành viên chính thức của PIRC – Câu lạc bộ Quan hệ Quốc tế Trường Dược và SV5T – Câu lạc bộ Sinh viên 5 Tốt Đại học Y Dược TP.HCM. Mình cũng đang làm Lớp trưởng lớp D25B, phụ trách kết nối và phối hợp tổ chức các hoạt động của lớp.',
      },
      {
        id: 'tl-ug',
        period: '2021–2024',
        title: 'Cộng đồng sáng tạo & Underground',
        description:
          'Trước khi vào đại học, mình đã có một quãng thời gian gắn bó với nghệ thuật và âm nhạc, và may mắn được tham gia, đóng góp trong nhiều cộng đồng sáng tạo như TYHH, VNPS, VNDX, Fiftysix Society,... Trong giai đoạn 2021–2024, mình từng làm trưởng nhóm và điều hành một số cộng đồng âm nhạc underground, như NKT (khoảng 60 thành viên) và VST (khoảng 30 thành viên). Những trải nghiệm này giúp mình học được rất nhiều về cách xây dựng cộng đồng, kết nối nghệ sĩ và tổ chức hoạt động âm nhạc.',
      },
      {
        id: 'tl-vsl',
        period: 'Vietnamese Sound Label',
        title: 'Đơn vị phát hành & quản lý âm nhạc',
        description:
          'Từ đó, mình sáng lập Vietnamese Sound Label, một đơn vị phát hành và quản lý âm nhạc với mong muốn đồng hành cùng các nghệ sĩ trẻ. Suốt quá trình này, mình có cơ hội được hợp tác với nhiều nghệ sĩ trong cộng đồng như Hayho, Blaze-H, Beerus Beat,...',
        url: 'https://www.facebook.com/profile.php?id=61570575945435',
        urlLabel: 'Facebook Vietnamese Sound Label',
      },
      {
        id: 'tl-2026',
        period: '2026',
        title: 'DaraNox',
        description:
          'Sang năm 2026, mình bắt đầu thử sức với lĩnh vực công nghệ qua DaraNox, một dự án nghiên cứu, phát triển và thử nghiệm các sản phẩm số. Mục tiêu của mình là từng bước xây dựng một hệ sinh thái sản phẩm độc lập, gồm phần mềm, ứng dụng, website và các tiện ích giải quyết những nhu cầu thực tế của người dùng. Một số sản phẩm mình đang phát triển là The D25B Times, DaraAnki và DaraScribe. Mình mong các sản phẩm này có thể kết nối với nhau, dễ mở rộng và dần được vận hành chuyên nghiệp hơn trong tương lai.',
        url: 'https://www.facebook.com/daranox.lab',
        urlLabel: 'Facebook DaraNox',
      },
    ],
    whyHeading: 'Vì sao lại là y tế?',
    whyBody:
      'Có thể nhiều người thấy hướng đi của mình hơi khác biệt, nhưng sự quan tâm đến y học thật ra đã hình thành từ khi mình còn nhỏ. Mình hay suy nghĩ về linh hồn, cơ thể và mối liên hệ giữa chúng, và những câu hỏi về sự sống ấy khiến mình tò mò về lĩnh vực y tế, nơi mình được tìm hiểu sâu hơn về cơ thể con người và cách cơ thể duy trì sự sống.',
    hobbiesLabel: 'Ngoài ra, mình còn thích khám phá nhiều thứ khác như:',
    hobbies: [
      'Chế tác diorama',
      'Mô hình và figure tỷ lệ 1:64',
      'Tarot Reading',
      'Quản lý nghệ sĩ',
      'Viết tiểu thuyết',
      'Food Reviewing',
    ],
    quote: '“Mình có khá nhiều đam mê và muốn sống trọn vẹn với chúng.”',
    closing:
      'Với mình, mỗi lĩnh vực không chỉ là một sở thích mà còn là cơ hội để học hỏi, trải nghiệm và tạo ra những điều mới. Mình không muốn giới hạn bản thân trong một danh xưng hay một con đường duy nhất, mà muốn tiếp tục dám bắt đầu, chủ động phát triển và khám phá thêm nhiều khả năng của chính mình.\nNếu bạn thấy thú vị, hãy cùng mình đi tiếp hành trình này nhé!',
  },
  music: {
    title: 'Cá Ino',
    subtitle: 'InoYasha – Nguyễn Minh Huy',
    artworkAlt: 'Artwork Cánh Cò – Cá Ino 2022',
  },
  socialLinks: [
    {
      id: 'soc-sp',
      label: 'Spotify',
      url: 'https://open.spotify.com/intl-vi/artist/4Lzd0TgoPnYQSiO5GsahwO?si=Har5H-_ZSEq4G94-OkKsCg',
      color: '#1db954',
      icon: 'sp',
      subtitle: 'Nghe trên Spotify',
    },
    {
      id: 'soc-yt',
      label: 'YouTube',
      url: 'https://www.youtube.com/@inoyasha1205',
      color: '#ff0000',
      icon: 'yt',
      subtitle: 'Xem trên YouTube',
    },
    {
      id: 'soc-fb',
      label: 'Facebook',
      url: 'https://www.facebook.com/inoyasha1205',
      color: '#1877f2',
      icon: 'fb',
      subtitle: 'Theo dõi trên Facebook',
    },
    {
      id: 'soc-sc',
      label: 'SoundCloud',
      url: 'https://soundcloud.com/caino-sc',
      color: '#ff5500',
      icon: 'sc',
      subtitle: 'Nghe trên SoundCloud',
    },
    {
      id: 'soc-am',
      label: 'Apple Music',
      url: 'https://music.apple.com/vn/artist/c%C3%A1-ino/1649556860',
      color: '#fa243c',
      icon: 'am',
      subtitle: 'Nghe trên Apple Music',
    },
  ],
  projects: {
    heading: 'All of my projects',
    items: [
      {
        id: 'proj-vsl',
        title: 'Vietnamese Sound Label',
        description:
          'Mọi bản nhạc đều bắt đầu từ một căn phòng nhỏ và một giấc mơ lớn. Vietnamese Sound Label là nơi giấc mơ ấy được tiếp sức: phát hành nhạc, quản lý âm nhạc, cung cấp beat và artwork cùng mọi dịch vụ để nghệ sĩ trẻ chỉ cần tập trung vào điều quan trọng nhất – sáng tạo.',
        url: 'https://www.facebook.com/profile.php?id=61570575945435',
        urlLabel: 'Fanpage Facebook',
        chips: ['Phát hành nhạc', 'Quản lý âm nhạc', 'Beat', 'Artwork'],
        subProjects: [],
      },
      {
        id: 'proj-daranox',
        title: 'DaraNox',
        description:
          'Hệ thống sáng tạo và phát triển các tiện ích công nghệ, lập trình website trực tuyến – nơi những ý tưởng nhỏ được thử nghiệm, tinh chỉnh và trở thành sản phẩm dùng được. Các chương trình đã khởi chạy:',
        url: 'https://www.facebook.com/daranox.lab',
        urlLabel: 'Fanpage Facebook',
        chips: [],
        subProjects: [
          {
            id: 'sub-daraanki',
            title: 'DaraAnki',
            defaultOpen: true,
            paragraphs: [
              'Tiện ích tạo và quản lý thẻ ghi nhớ, tích hợp trực tiếp với Anki. Đi kèm tiện ích mở rộng DaraAnki.ankiaddon để giải mã, hiển thị và quản lý các bộ thẻ ngay trong Anki.',
            ],
            bullets: [
              {
                id: 'b1',
                lead: 'Phân tích tài liệu chuyên sâu:',
                text: 'nhận .pdf, .docx, .xlsx,... và công nghệ Multimodal OCR & Vision đọc cả PDF dạng slide.',
              },
              {
                id: 'b2',
                lead: 'Thẻ Hình Ảnh:',
                text: 'nhiều ảnh trong một thẻ; AI tự nhận diện bố cục và tối ưu cách hiển thị trên Anki.',
              },
              {
                id: 'b3',
                lead: 'Ký tự và công thức:',
                text: 'ký hiệu đặc biệt, công thức Toán và Hóa được tự động nhận diện, chuyển đổi trước khi tạo thẻ.',
              },
              {
                id: 'b4',
                lead: 'Hỗ trợ học tập:',
                text: 'Text-to-Speech tự đọc nội dung thẻ ngôn ngữ; Phonetic Recognition tự điều chỉnh phiên âm.',
              },
              {
                id: 'b5',
                lead: 'Tiện ích mở rộng:',
                text: 'chèn liên kết YouTube, tùy chỉnh màu giao diện và nhiều công cụ soạn thẻ khác.',
              },
              {
                id: 'b6',
                lead: 'Dạng thẻ:',
                text: 'Flashcard, Multiple Choice, Cloze Deletion, Fill in the Blank.',
              },
            ],
          },
          {
            id: 'sub-darascribe',
            title: 'DaraScribe',
            defaultOpen: false,
            paragraphs: [
              'Phần mềm nâng cao chất lượng văn bản qua phân tích, đánh giá và đề xuất cải thiện. DaraScribe nhận diện các dấu hiệu liên quan đến việc dùng AI; bạn chủ động giữ nguyên, sửa theo đề xuất hoặc tự cải thiện theo nhận xét để văn bản tự nhiên, mạch lạc và mang dấu ấn riêng.',
            ],
            bullets: [
              {
                id: 'ds1',
                lead: '',
                text: 'Hỗ trợ xây dựng dàn ý, giúp hệ thống hóa ý tưởng ngay từ chủ đề còn trống.',
              },
              {
                id: 'ds2',
                lead: '',
                text: 'Hiển thị mức tương quan giữa dấu hiệu của văn bản AI và văn bản người viết. Đây là kết quả tham khảo, không phải kết luận tuyệt đối.',
              },
              {
                id: 'ds3',
                lead: '',
                text: 'Phân tích tiếng Việt và tiếng Anh; các phiên bản sau dự kiến tự nhận diện ngôn ngữ.',
              },
            ],
            noteTag: 'Miễn phí',
            noteText: 'trải nghiệm trong 06 tháng kể từ ngày ra mắt bản thử nghiệm.',
          },
          {
            id: 'sub-d25b',
            title: 'The D25B Times',
            tag: 'v3.0',
            defaultOpen: false,
            paragraphs: [
              'Một tờ báo số cho cả một thế hệ. The D25B Times gom những gì lớp D25B cần vào một nơi: thông tin thiết yếu, tiện ích và học liệu, với trải nghiệm người dùng đặt lên hàng đầu để tra cứu đúng thứ cần tìm chỉ trong vài chạm.',
              'Cánh cửa cũng mở cho các bạn đồng khóa và các em khóa dưới. Phiên bản 3.0 là đợt nâng cấp lớn, hướng tới trải nghiệm thuận tiện, trực quan, nhất là khi tìm kiếm và khai thác thông tin.',
            ],
            bullets: [],
          },
        ],
      },
    ],
  },
  gallery: {
    heading: 'My Gallery',
    intro: 'Không gian trưng bày những món sưu tầm và câu chuyện phía sau mỗi tác phẩm.',
    exhibits: [
      {
        id: 'exhibit-skeleton-rexy',
        title: '[Mini GT] Porsche 911 GT3 R #77 AO Racing "Skeleton Rexy"',
        description: `Chiếc Porsche 911 GT3 R #77 "Skeleton Rexy" là phiên bản đặc biệt chỉ xuất hiện vào chặng đua hạ màn mùa giải dài 10 tiếng — Motul Petit Le Mans tại trường đua Michelin Raceway Road Atlanta (Mỹ), thuộc giải đua sức bền IMSA WeatherTech SportsCar Championship.
Hành trình của "bộ xương khủng long" này gắn liền với hai mùa giải đầy kịch tính:

1. Mùa giải 2025: Màn chào sân đầy tiếc nuối

• Bối cảnh: Lần đầu tiên AO Racing "thay áo" Halloween cho linh vật Rexy tại chặng đua tháng 10/2025 để tri ân người hâm mộ. Cầm lái chiếc #77 là bộ ba tay đua của Porsche: Laurin Heinrich, Klaus Bachler và Michael Christensen.
• Diễn biến: Skeleton Rexy nhập cuộc với tốc độ rất cao và duy trì thế cạnh tranh sòng phẳng ở nhóm đầu phân hạng GTD Pro. Tuy nhiên, bước ngoặt nghiệt ngã xảy ra khi cuộc đua bước sang giờ thứ 7: chiếc xe bị một nguyên mẫu thuộc phân hạng LMP2 va chạm mạnh trên đường đua. Sự cố khiến chiếc #77 hư hỏng nặng, đánh mất lợi thế cạnh tranh và lỡ hẹn với bục podium trong lần đầu ra mắt.

2. Mùa giải 2026: Tái xuất rực rỡ và cán đích Á quân

• Nâng cấp diện mạo: Tháng 10/2026, AO Racing mang Skeleton Rexy trở lại Road Atlanta cùng đội hình tay đua mới gồm Nick Tandy, Harry King và Alessio Picariello. Đặc biệt, bộ tem năm 2026 được bổ sung các chi tiết phản quang/phát sáng ở cửa xe và hàm răng để tỏa sáng khi chặng đua bước vào màn đêm.
• Diễn biến kịch tính: Trong suốt 10 tiếng thi đấu, Skeleton Rexy tạo nên màn rượt đuổi nghẹt thở với đối thủ đồng hương là chiếc Porsche #912 của đội Manthey. Khi bước vào những vòng cuối trong đêm tối, chiếc #912 bất ngờ cạn nhiên liệu và tụt lại phía sau, mở ra cơ hội bứt phá cho AO Racing.
• Thành tích: Skeleton Rexy xuất sắc cán đích ở vị trí thứ 2 phân hạng GTD Pro (chỉ xếp sau chiếc Aston Martin Vantage GT3 Evo #68). Kết quả này giúp đội AO Racing giành chiến thắng chặng GTD Pro thuộc khuôn khổ giải sức bền IMSA Michelin Endurance Cup tại Road Atlanta và khép lại mùa giải ở ngôi Á quân chung cuộc của hệ thống giải này.`,
        media: [
          {
            id: 'sr-video-1',
            type: 'video',
            url: '/assets/aistudio/939651155_1670755411126541_1102370648339013718_n_3abdab8f.MP4',
            caption: 'Video trưng bày Diorama Skeleton Rexy',
          },
          {
            id: 'sr-img-1',
            type: 'image',
            url: '/assets/aistudio/7B762018-598D-4F04-A60A-61CF15862A2E_54bb75cd.jpg',
            caption: 'Skeleton Rexy & Figure trong ánh đèn đêm',
          },
          {
            id: 'sr-img-2',
            type: 'image',
            url: '/assets/aistudio/75B29019-305B-42B7-945C-BC98FCF21E0B_64518844.jpg',
            caption: 'Diorama nghĩa địa sương mù xanh – góc trước',
          },
          {
            id: 'sr-img-3',
            type: 'image',
            url: '/assets/aistudio/0302C709-EF35-41AE-98BA-073E849A1274_3766766d.jpg',
            caption: 'Toàn cảnh Diorama Halloween',
          },
          {
            id: 'sr-img-4',
            type: 'image',
            url: '/assets/aistudio/9309ECFC-A3C9-45BD-A3B4-7A972BFE5980_8be8ff40.jpg',
            caption: 'Góc chính diện hàm răng Skeleton Rexy',
          },
          {
            id: 'sr-img-5',
            type: 'image',
            url: '/assets/aistudio/CAA925F8-5784-4771-BC56-DB86EDCDB39F_173a7338.jpg',
            caption: 'Góc ngang thân xe #77',
          },
          {
            id: 'sr-img-6',
            type: 'image',
            url: '/assets/aistudio/B3A4A899-28DF-44AA-BAFF-66584A9799C9_10554354.jpg',
            caption: 'Góc sau dưới cành cây ma quái',
          },
          {
            id: 'sr-img-7',
            type: 'image',
            url: '/assets/aistudio/D68E529E-2169-4BE4-A058-17B9AA3F9815_05521c8f.jpg',
            caption: 'Chi tiết đuôi xe & cánh gió AO Racing',
          },
          {
            id: 'sr-img-8',
            type: 'image',
            url: '/assets/aistudio/EFC86DBA-0251-44C3-BD21-027C1644A3FE_cd1c0eef.jpg',
            caption: 'Bố cục tủ kính trưng bày Diorama',
          },
        ],
      },
    ],
    groups: [],
  },
  contact: {
    heading: 'Contact with me',
    intro: 'Hợp tác âm nhạc, đặt beat và artwork, góp ý cho sản phẩm DaraNox, hay chỉ muốn trò chuyện – cứ nhắn cho mình.',
    links: [
      {
        id: 'ct-mail',
        label: 'Email',
        url: 'mailto:nmhuy.pharma@gmail.com',
        color: '#e8c47c',
        icon: 'ml',
        subtitle: 'nmhuy.pharma@gmail.com',
      },
      {
        id: 'ct-fb',
        label: 'Facebook',
        url: 'https://www.facebook.com/nguyenminhhuy1205',
        color: '#1877f2',
        icon: 'fb',
        subtitle: 'Nguyễn Minh Huy',
      },
      {
        id: 'ct-daranox',
        label: 'DaraNox',
        url: 'https://www.facebook.com/daranox.lab',
        color: '#1877f2',
        icon: 'fb',
        subtitle: 'Facebook Fanpage · daranox.lab',
      },
      {
        id: 'ct-vsl',
        label: 'Vietnamese Sound Label',
        url: 'https://www.facebook.com/profile.php?id=61570575945435',
        color: '#1877f2',
        icon: 'fb',
        subtitle: 'Facebook Fanpage',
      },
    ],
  },
};
