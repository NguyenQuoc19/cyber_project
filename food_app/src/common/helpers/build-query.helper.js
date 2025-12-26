import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const buildQueryPrisma = (query) => {
    let { page, pageSize, filters } = query;

    const pageDefault = 1;
    const pageSizeDefault = 10;

    // Đảm bảo là số
    page = Number(page);
    pageSize = Number(pageSize);

    // Nếu gửi chữ lên
    page = Number(page) || pageDefault;
    pageSize = Number(pageSize) || pageSizeDefault;

    // Nếu mà gửi số âm
    page = page < 0 ? Math.max(page, pageDefault) : page;
    pageSize = pageSize < 0 ? Math.max(pageSize, pageSizeDefault) : pageSize;

    try {
        filters = filters ? JSON.parse(filters) : {};
    } catch (error) {
        throw new BadRequestException("Filters must be a valid JSON string");
    }

    // xử lý filters
    for (const [key, value] of Object.entries(filters)) {
        // string
        if (typeof value === "string") filters[key] = { contains: value };

        // date
    }

    const index = (page - 1) * pageSize;

    const where = { ...filters, is_deleted: false, };
    // console.log("query", { page, pageSize, index, filters, where });

    return {
        page,
        pageSize,
        where,
        index,
    };
}

const filterHelper = async (model, { where, index, pageSize, include, select }) => {
    const totalPromise = model.count({ where: where });

    // prisma
    const resultPromise = model.findMany({
        where: where,
        skip: index, // skip tới vị trí index nào (OFFSET)
        take: pageSize, // take lấy bao nhiêu phần tử (LIMIT),
        include: include,
        select: select
    });

    const [total, result] = await Promise.all([totalPromise, resultPromise]);

    return {
        data: result,
        totalItem: total
    }
}

export {
    filterHelper,
    buildQueryPrisma
}